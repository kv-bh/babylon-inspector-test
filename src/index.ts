import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { TargetCamera } from "@babylonjs/core/Cameras/targetCamera";

import "@babylonjs/core/Meshes/thinInstanceMesh";
import "@babylonjs/core/Materials/Textures/baseTexture.polynomial";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const engine = new Engine(canvas, true);

const createScene = async () => {
    const scene = new Scene(engine);

    const camera = new TargetCamera('camera', new Vector3(0, 0, 0), scene);
    scene.activeCamera = camera;

    return scene;
};

createScene().then((scene) => {
    engine.runRenderLoop(() => {
        scene.render();
    });

    (async () => {
        try {
            const inspectorModule = await import('@babylonjs/inspector');
            inspectorModule.ShowInspector(scene, {});
        } catch (error) {
            console.error(error);
        }
    })();
});

window.addEventListener("resize", () => {
    engine.resize();
});
