
class BeamsBackground {
    constructor(containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.options = Object.assign({
            beamWidth: 3,
            beamHeight: 30,
            beamNumber: 20,
            lightColor: '#f4c305',
            speed: 2,
            noiseIntensity: 1.75,
            scale: 0.2,
            rotation: 30
        }, options);

        this.init();
    }

    init() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 20;

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.domElement.style.position = 'fixed';
        this.renderer.domElement.style.top = '0';
        this.renderer.domElement.style.left = '0';
        this.renderer.domElement.style.zIndex = '0';
        this.renderer.domElement.style.pointerEvents = 'none';
        this.container.appendChild(this.renderer.domElement);

        this.setupLights();
        this.setupBeams();
        this.animate();

        window.addEventListener('resize', () => this.onResize());
    }

    setupLights() {
        const ambient = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambient);

        this.dirLight = new THREE.DirectionalLight(this.options.lightColor, 20); // High intensity for glow
        this.dirLight.position.set(0, 5, 15);
        this.scene.add(this.dirLight);
    }

    setupBeams() {
        const noise = `
        float random (in vec2 st) {
            return fract(sin(dot(st.xy, vec2(12.9898,78.233)))* 43758.5453123);
        }
        float noise (in vec2 st) {
            vec2 i = floor(st);
            vec2 f = fract(st);
            float a = random(i);
            float b = random(i + vec2(1.0, 0.0));
            float c = random(i + vec2(0.0, 1.0));
            float d = random(i + vec2(1.0, 1.0));
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
        }
        vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
        vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
        vec3 fade(vec3 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}
        float cnoise(vec3 P){
          vec3 Pi0 = floor(P);
          vec3 Pi1 = Pi0 + vec3(1.0);
          Pi0 = mod(Pi0, 289.0);
          Pi1 = mod(Pi1, 289.0);
          vec3 Pf0 = fract(P);
          vec3 Pf1 = Pf0 - vec3(1.0);
          vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
          vec4 iy = vec4(Pi0.yy, Pi1.yy);
          vec4 iz0 = Pi0.zzzz;
          vec4 iz1 = Pi1.zzzz;
          vec4 ixy = permute(permute(ix) + iy);
          vec4 ixy0 = permute(ixy + iz0);
          vec4 ixy1 = permute(ixy + iz1);
          vec4 gx0 = ixy0 / 7.0;
          vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
          gx0 = fract(gx0);
          vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
          vec4 sz0 = step(gz0, vec4(0.0));
          gx0 -= sz0 * (step(0.0, gx0) - 0.5);
          gy0 -= sz0 * (step(0.0, gy0) - 0.5);
          vec4 gx1 = ixy1 / 7.0;
          vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
          gx1 = fract(gx1);
          vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
          vec4 sz1 = step(gz1, vec4(0.0));
          gx1 -= sz1 * (step(0.0, gx1) - 0.5);
          gy1 -= sz1 * (step(0.0, gy1) - 0.5);
          vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
          vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
          vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
          vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
          vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
          vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
          vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
          vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);
          vec4 norm0 = taylorInvSqrt(vec4(dot(g000,g000),dot(g010,g010),dot(g100,g100),dot(g110,g110)));
          g000 *= norm0.x; g010 *= norm0.y; g100 *= norm0.z; g110 *= norm0.w;
          vec4 norm1 = taylorInvSqrt(vec4(dot(g001,g001),dot(g011,g011),dot(g101,g101),dot(g111,g111)));
          g001 *= norm1.x; g011 *= norm1.y; g101 *= norm1.z; g111 *= norm1.w;
          float n000 = dot(g000, Pf0);
          float n100 = dot(g100, vec3(Pf1.x,Pf0.yz));
          float n010 = dot(g010, vec3(Pf0.x,Pf1.y,Pf0.z));
          float n110 = dot(g110, vec3(Pf1.xy,Pf0.z));
          float n001 = dot(g001, vec3(Pf0.xy,Pf1.z));
          float n101 = dot(g101, vec3(Pf1.x,Pf0.y,Pf1.z));
          float n011 = dot(g011, vec3(Pf0.x,Pf1.yz));
          float n111 = dot(g111, Pf1);
          vec3 fade_xyz = fade(Pf0);
          vec4 n_z = mix(vec4(n000,n100,n010,n110),vec4(n001,n101,n011,n111),fade_xyz.z);
          vec2 n_yz = mix(n_z.xy,n_z.zw,fade_xyz.y);
          float n_xyz = mix(n_yz.x,n_yz.y,fade_xyz.x);
          return 2.2 * n_xyz;
        }
        `;

        this.uniforms = {
            time: { value: 0 },
            uSpeed: { value: this.options.speed },
            uNoiseIntensity: { value: this.options.noiseIntensity },
            uScale: { value: this.options.scale },
            diffuse: { value: new THREE.Color(0x000000) },
            roughness: { value: 0.3 },
            metalness: { value: 0.3 },
            envMapIntensity: { value: 10 }
        };

        const material = new THREE.MeshStandardMaterial({
            color: 0x000000,
            roughness: 0.1,
            metalness: 0.8,
            transparent: true,
            opacity: 1.0,
            side: THREE.DoubleSide
        });

        material.onBeforeCompile = (shader) => {
            shader.uniforms.time = this.uniforms.time;
            shader.uniforms.uSpeed = this.uniforms.uSpeed;
            shader.uniforms.uNoiseIntensity = this.uniforms.uNoiseIntensity;
            shader.uniforms.uScale = this.uniforms.uScale;

            shader.vertexShader = `
                varying vec3 vEye;
                varying float vNoise;
                varying vec3 vPosition;
                uniform float time;
                uniform float uSpeed;
                uniform float uNoiseIntensity;
                uniform float uScale;
                ${noise}
                float getPos(vec3 pos, vec2 uv) {
                    vec3 noisePos = vec3(pos.x * 0., pos.y - uv.y, pos.z + time * uSpeed * 3.) * uScale;
                    return cnoise(noisePos);
                }
                vec3 getCurrentPos(vec3 pos, vec2 uv) {
                    vec3 newpos = pos;
                    newpos.z += getPos(pos, uv);
                    return newpos;
                }
                vec3 getNormal(vec3 pos, vec2 uv) {
                    vec3 curpos = getCurrentPos(pos, uv);
                    vec3 nextposX = getCurrentPos(pos + vec3(0.01, 0.0, 0.0), uv);
                    vec3 nextposZ = getCurrentPos(pos + vec3(0.0, -0.01, 0.0), uv);
                    vec3 tangentX = normalize(nextposX - curpos);
                    vec3 tangentZ = normalize(nextposZ - curpos);
                    return normalize(cross(tangentZ, tangentX));
                }
                ${shader.vertexShader}
            `;

            shader.vertexShader = shader.vertexShader.replace(
                '#include <begin_vertex>',
                `vec3 transformed = getCurrentPos(position, uv);`
            );
            shader.vertexShader = shader.vertexShader.replace(
                '#include <beginnormal_vertex>',
                `vec3 objectNormal = getNormal(position, uv);`
            );

            shader.fragmentShader = `
                uniform float uNoiseIntensity;
                ${noise}
                ${shader.fragmentShader}
            `;
            shader.fragmentShader = shader.fragmentShader.replace(
                '#include <dithering_fragment>',
                `#include <dithering_fragment>
                float randomNoise = noise(gl_FragCoord.xy);
                gl_FragColor.rgb -= randomNoise / 15. * uNoiseIntensity;`
            );
        };

        const geometry = this.createStackedPlanesBufferGeometry(
            this.options.beamNumber,
            this.options.beamWidth,
            this.options.beamHeight,
            0,
            100
        );

        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.rotation.z = this.options.rotation * (Math.PI / 180);
        this.scene.add(this.mesh);
    }

    createStackedPlanesBufferGeometry(n, width, height, spacing, heightSegments) {
        const geometry = new THREE.BufferGeometry();
        const numVertices = n * (heightSegments + 1) * 2;
        const numFaces = n * heightSegments * 2;
        const positions = new Float32Array(numVertices * 3);
        const indices = new Uint32Array(numFaces * 3);
        const uvs = new Float32Array(numVertices * 2);

        let vertexOffset = 0;
        let indexOffset = 0;
        let uvOffset = 0;
        const totalWidth = n * width + (n - 1) * spacing;
        const xOffsetBase = -totalWidth / 2;

        for (let i = 0; i < n; i++) {
            const xOffset = xOffsetBase + i * (width + spacing);
            const uvXOffset = Math.random() * 300;
            const uvYOffset = Math.random() * 300;

            for (let j = 0; j <= heightSegments; j++) {
                const y = height * (j / heightSegments - 0.5);
                const v0 = [xOffset, y, 0];
                const v1 = [xOffset + width, y, 0];
                positions.set([...v0, ...v1], vertexOffset * 3);

                const uvY = j / heightSegments;
                uvs.set([uvXOffset, uvY + uvYOffset, uvXOffset + 1, uvY + uvYOffset], uvOffset);

                if (j < heightSegments) {
                    const a = vertexOffset,
                        b = vertexOffset + 1,
                        c = vertexOffset + 2,
                        d = vertexOffset + 3;
                    indices.set([a, b, c, c, b, d], indexOffset);
                    indexOffset += 6;
                }
                vertexOffset += 2;
                uvOffset += 4;
            }
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
        geometry.setIndex(new THREE.BufferAttribute(indices, 1));
        geometry.computeVertexNormals();
        return geometry;
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        // Match React Fiber's 0.1 * delta approx (assuming 60fps)
        this.uniforms.time.value += 0.0015; 
        this.renderer.render(this.scene, this.camera);
    }
}
