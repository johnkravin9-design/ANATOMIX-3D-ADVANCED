import { useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";
import { Box3, Vector3 } from "three";

const MODEL_URL =
  "https://raw.githubusercontent.com/LluisV/Z-Anatomy/6c7f9016bd5899ac8edafd31b9900c151df42ed6/Resources/Models/FBX/SkeletalSystem100.fbx";

const BONE_COLOR = "#e8dfc8";

// Exclude the separately licensed inner-ear structures.
function isExcludedStructure(name) {
  return /^(cochlea|vestibule)[lr]?$/i.test(name.trim());
}

export default function SkeletonModel({ onMeshSelect }) {
  const source = useLoader(FBXLoader, MODEL_URL);

  const model = useMemo(() => {
    const root = source.clone(true);

    root.traverse((object) => {
      if (!object.isMesh) return;

      if (isExcludedStructure(object.name)) {
        object.visible = false;
        return;
      }

      object.castShadow = true;
      object.receiveShadow = true;

      object.userData.originalName = object.name;

      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      const updatedMaterials = materials.map((material) => {
        const copy = material.clone();

        if (copy.color) {
          copy.color.set(BONE_COLOR);
        }

        copy.roughness = 0.78;
        copy.metalness = 0;

        return copy;
      });

      object.material = Array.isArray(object.material)
        ? updatedMaterials
        : updatedMaterials[0];
    });

    // Centre and scale the complete model.
    const bounds = new Box3().setFromObject(root);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());

    if (size.y > 0) {
      const scale = 5.8 / size.y;

      root.scale.setScalar(scale);

      root.position.set(
        -center.x * scale,
        -center.y * scale,
        -center.z * scale
      );
    }

    return root;
  }, [source]);

  return (
    <primitive
      object={model}
      onClick={(event) => {
        event.stopPropagation();

        const mesh = event.object;

        if (mesh?.isMesh) {
          onMeshSelect?.({
            name: mesh.userData.originalName || mesh.name,
            object: mesh
          });
        }
      }}
    />
  );
}
