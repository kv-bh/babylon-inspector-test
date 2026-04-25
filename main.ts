import {Vector3} from '@babylonjs/core/Maths/math.vector';
import {TargetCamera} from '@babylonjs/core/Cameras/targetCamera';
import {Engine} from '@babylonjs/core/Engines/engine';
import {Scene} from '@babylonjs/core/scene';

function setMessage(value: string): void {
  document.querySelector('.message')!.textContent = value;
}

async function main(): Promise<void> {
  try {
    setMessage('Creating scene...');
    const canvas = document.querySelector("canvas");
    if (canvas === null) { throw new Error('Missing canvas'); }
    const engine = new Engine(canvas, true);

    const scene = new Scene(engine);
    scene.clearColor.set(0.1, 0.4, 0.9, 1);

    const camera = new TargetCamera('camera', new Vector3(0, 0, 0), scene);
    scene.activeCamera = camera;

    engine.runRenderLoop(() => { scene.render(); });
    window.addEventListener("resize", () => { engine.resize(); });

    setMessage('Loading inspector...');
    try {
      const inspectorModule = await import('@babylonjs/inspector');
      scene.clearColor.set(0.5, 0.9, 0.2, 1);
      inspectorModule.ShowInspector(scene, {});
      setMessage('Success!');
    } catch (error) {
      scene.clearColor.set(0.9, 0.2, 0.1, 1);
      throw error;
    }
  } catch (error) {
    setMessage(error instanceof Error ? error.message : `${error}`);
    console.error(error);
  }
}

void main();
