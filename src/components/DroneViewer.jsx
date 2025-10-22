import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';

const DroneModel = ({ isHovered, mousePosition }) => {
  const { scene } = useGLTF('/drone.glb');
  const droneRef = useRef();
  const idleAnimationRef = useRef(0);

  useFrame((state) => {
    if (droneRef.current) {
      if (isHovered && mousePosition) {
        // Follow mouse movement when hovered
        droneRef.current.rotation.y = THREE.MathUtils.lerp(mousePosition.x * Math.PI, 0, 0.02);
        droneRef.current.rotation.x = THREE.MathUtils.lerp(mousePosition.y * 1.75, 0, 0.02);
      } else {
        // Return to original position when not hovered
        droneRef.current.rotation.y = THREE.MathUtils.lerp(droneRef.current.rotation.y, 0, 0.05);
        droneRef.current.rotation.x = THREE.MathUtils.lerp(droneRef.current.rotation.x, 0, 0.05);
      }
    }
  });

  return <primitive object={scene} ref={droneRef} scale={4} />;
};

const DroneViewer = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef();

  const handleMouseMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePosition({ x, y });
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-pointer bg-blue"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} />
        <DroneModel isHovered={isHovered} mousePosition={mousePosition} />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          enabled={false}
        />
      </Canvas>
    </div>
  );
};

export default DroneViewer;
