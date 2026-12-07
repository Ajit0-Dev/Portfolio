import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";
import type { Theme } from "../../../context/ThemeProvider";

const setLighting = (scene: THREE.Scene, initialTheme: Theme = "dark") => {
  const isLight = initialTheme === "light";

  const ambientLight = new THREE.AmbientLight(
    isLight ? 0xffffff : 0xf5eedc,
    0
  );
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(
    isLight ? 0xffffff : 0xf5eedc,
    0
  );
  directionalLight.position.set(-0.47, 1.2, 1.4);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 1024;
  directionalLight.shadow.mapSize.height = 1024;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  const rimLight = new THREE.DirectionalLight(
    isLight ? 0xd9f2ea : 0xf5d77e,
    0
  );
  rimLight.position.set(1.6, 1.8, -1.2);
  scene.add(rimLight);

  const pointLight = new THREE.PointLight(
    isLight ? 0xeaf9f5 : 0xf5d77e,
    0,
    100,
    3
  );
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = true;
  scene.add(pointLight);

  let currentTheme: Theme = initialTheme;
  let lightsReady = false;

  new RGBELoader()
    .setPath("/models/")
    .load("char_enviorment.hdr", function (texture) {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentIntensity = lightsReady
        ? currentTheme === "light"
          ? 0.24
          : 0.16
        : 0;
      scene.environmentRotation.set(5.76, 85.85, 1);
    });

  function setPointLight(screenLight: THREE.Object3D | null) {
    if (
      screenLight instanceof THREE.Mesh &&
      screenLight.material instanceof THREE.MeshStandardMaterial &&
      screenLight.material.opacity > 0.9
    ) {
      pointLight.intensity = screenLight.material.emissiveIntensity * 12;
    } else {
      pointLight.intensity = 0;
    }
  }

  function applyTheme(theme: Theme) {
    currentTheme = theme;
    const lightMode = theme === "light";
    ambientLight.color.setHex(lightMode ? 0xffffff : 0xf5eedc);
    directionalLight.color.setHex(lightMode ? 0xffffff : 0xf5eedc);
    rimLight.color.setHex(lightMode ? 0xcdece3 : 0xf5d77e);
    pointLight.color.setHex(lightMode ? 0xdff5ee : 0xf5d77e);

    if (lightsReady) {
      gsap.to(scene, {
        environmentIntensity: lightMode ? 0.24 : 0.16,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(ambientLight, {
        intensity: lightMode ? 0.9 : 0.55,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(directionalLight, {
        intensity: lightMode ? 1.35 : 1.15,
        duration: 0.6,
        ease: "power2.out",
      });
      gsap.to(rimLight, {
        intensity: lightMode ? 0.55 : 0.65,
        duration: 0.6,
        ease: "power2.out",
      });
    }
  }

  function turnOnLights() {
    lightsReady = true;
    const lightMode = currentTheme === "light";
    gsap.to(scene, {
      environmentIntensity: lightMode ? 0.24 : 0.16,
      duration: 1.0,
      ease: "power2.inOut",
    });
    gsap.to(ambientLight, {
      intensity: lightMode ? 0.9 : 0.55,
      duration: 1.0,
      ease: "power2.inOut",
    });
    gsap.to(directionalLight, {
      intensity: lightMode ? 1.35 : 1.15,
      duration: 1.0,
      ease: "power2.inOut",
    });
    gsap.to(rimLight, {
      intensity: lightMode ? 0.55 : 0.65,
      duration: 1.0,
      ease: "power2.inOut",
    });
  }

  return { setPointLight, turnOnLights, applyTheme };
};

export default setLighting;
