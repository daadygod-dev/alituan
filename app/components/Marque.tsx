import { Children, type ReactNode } from "react";
interface MarqueProps {
    children: ReactNode,
    speed: number,

}

export default function Marque({ children, speed = 20 }: MarqueProps) {
    const items = Children.toArray(children);

    return (
        <div className="overflow-hidden whitespace-nowrap">
            <div
                className="flex w-max animate-marquee gap-6"
                style={{ animationDuration: `${speed}s` }}
            >
                {items}
                {items /* duplicate for seamless loop */}
            </div>
        </div>

    )

}