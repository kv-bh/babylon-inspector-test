import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { AppendSceneAsync } from "@babylonjs/core/Loading/sceneLoader";
import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";

// Side-effect imports: these register plugins and augment prototypes at load time
import "@babylonjs/core/Loading/loadingScreen";
import "@babylonjs/core/Helpers/sceneHelpers";
import "@babylonjs/core/Materials/standardMaterial";
import "@babylonjs/core/Materials/PBR/pbrMaterial";
import "@babylonjs/core/Materials/Textures/Loaders/envTextureLoader";
import "@babylonjs/loaders/glTF";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const engine = new Engine(canvas, true);

const createScene = async () => {
    const scene = new Scene(engine);

    // Load a glTF model
    await AppendSceneAsync("https://assets.babylonjs.com/meshes/boombox.glb", scene);

    // Create a default camera that frames the loaded model
    scene.createDefaultCamera(true, true, true);
    // Rotate the camera to face the front of the model
    (scene.activeCamera as ArcRotateCamera).alpha += Math.PI;

    // Create a default environment (skybox + ground + environment lighting)
    scene.createDefaultEnvironment({
        createGround: true,
        createSkybox: true,
    });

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
