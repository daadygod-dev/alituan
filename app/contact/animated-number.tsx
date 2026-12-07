"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface AnimatedNumberProps {
    value: number;
    maximumFractionDigits?: number;
}

export default function AnimatedNumber({
    value,
    maximumFractionDigits = 0,
}: AnimatedNumberProps) {
    const motionVal = useMotionValue(value);
    const spring = useSpring(motionVal, {
        stiffness: 100,
        damping: 30,
        mass: 1,
    });
    const display = useTransform(spring, (v) =>
        v.toLocaleString("en-US", {
            minimumFractionDigits: maximumFractionDigits,
            maximumFractionDigits,
        })
    );

    useEffect(() => {
        motionVal.set(value);
    }, [value, motionVal]);

    return <motion.span>{display}</motion.span>;
}
