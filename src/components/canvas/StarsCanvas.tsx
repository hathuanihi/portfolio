import {
    useState,
    useRef,
    Suspense
} from "react";
import type { Points as ThreePoints } from "three";

import {
    Canvas,
    useFrame
} from "@react-three/fiber";

import {
    Points,
    PointMaterial,
    Preload
} from "@react-three/drei";

import * as random from "maath/random/dist/maath-random.cjs";

const Stars = (props: Record<string, unknown>) => {
    const ref = useRef<ThreePoints | null>(null);
    const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.2 }) as Float32Array);

    useFrame((_, delta) => {
        if (!ref.current) return;
        ref.current.rotation.x += delta / 10;
        ref.current.rotation.y += delta / 15;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>   
                <PointMaterial 
                    transparent 
                    color="#f00" 
                    size={0.002} 
                    sizeAttenuation
                    depthWrite={false} />
            </Points>
        </group>
    )
}

const StarsCanvas = (props: Record<string, unknown>) => {
    return (
        <div className="w-full h-auto absolute inset-0 z-[-1]">
            <Canvas camera={{ position: [0, 0, 1] }} {...props}>
                <Suspense fallback={null}>
                    <Stars />
                </Suspense>
                <Preload all />
            </Canvas>
        </div>
    )
}

export default StarsCanvas;