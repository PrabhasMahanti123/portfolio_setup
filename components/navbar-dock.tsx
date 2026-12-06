
"use client";

import { cn } from "@/lib/utils";
import { Brain, Code2, Home, Mail, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useRef, useState } from "react";
import { MotionValue, motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export const NavbarDock = () => {
    return (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
            <FloatingDock
                items={[
                    { title: "Home", icon: <Home className="h-full w-full text-neutral-300" />, href: "/" },
                    { title: "About", icon: <User className="h-full w-full text-neutral-300" />, href: "#about" },
                    { title: "Projects", icon: <Code2 className="h-full w-full text-neutral-300" />, href: "#projects" },
                    { title: "Skills", icon: <Brain className="h-full w-full text-neutral-300" />, href: "#skills" },
                    { title: "Contact", icon: <Mail className="h-full w-full text-neutral-300" />, href: "#contact" },
                ]}
            />
        </div>
    );
};

const FloatingDock = ({
    items,
    desktopClassName,
    mobileClassName,
}: {
    items: { title: string; icon: React.ReactNode; href: string }[];
    desktopClassName?: string;
    mobileClassName?: string;
}) => {
    return (
        <>
            <FloatingDockDesktop items={items} className={desktopClassName} />
        </>
    );
};

const FloatingDockDesktop = ({
    items,
    className,
}: {
    items: { title: string; icon: React.ReactNode; href: string }[];
    className?: string;
}) => {
    let mouseX = useMotionValue(Infinity);
    return (
        <motion.div
            onMouseMove={(e) => mouseX.set(e.pageX)}
            onMouseLeave={() => mouseX.set(Infinity)}
            className={cn(
                "mx-auto flex h-16 gap-4 items-end rounded-2xl bg-neutral-900/40 border border-white/10 backdrop-blur-md px-4 pb-3",
                className
            )}
        >
            {items.map((item) => (
                <IconContainer mouseX={mouseX} key={item.title} {...item} />
            ))}
        </motion.div>
    );
};

function IconContainer({
    mouseX,
    title,
    icon,
    href,
}: {
    mouseX: MotionValue;
    title: string;
    icon: React.ReactNode;
    href: string;
}) {
    let ref = useRef<HTMLDivElement>(null);

    let distance = useTransform(mouseX, (val) => {
        let bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };

        return val - bounds.x - bounds.width / 2;
    });

    let widthTransform = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
    let heightTransform = useTransform(distance, [-150, 0, 150], [40, 80, 40]);

    let width = useSpring(widthTransform, {
        mass: 0.1,
        stiffness: 150,
        damping: 12,
    });
    let height = useSpring(heightTransform, {
        mass: 0.1,
        stiffness: 150,
        damping: 12,
    });

    const [hovered, setHovered] = useState(false);

    return (
        <Link href={href} aria-label={title}>
            <motion.div
                ref={ref}
                style={{ width, height }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="aspect-square rounded-full bg-neutral-800 flex items-center justify-center relative border border-white/10"
            >
                <motion.div
                    style={{ width: width, height: height }}
                    className="flex items-center justify-center"
                >
                    <div className="h-6 w-6">{icon}</div>
                </motion.div>
                {hovered && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, x: "-50%" }}
                        animate={{ opacity: 1, y: 0, x: "-50%" }}
                        exit={{ opacity: 0, y: 2, x: "-50%" }}
                        className="px-2 py-0.5 whitespace-pre rounded-md border border-gray-200 bg-gray-100 text-neutral-700 absolute left-1/2 -translate-x-1/2 -top-8 w-fit text-xs"
                    >
                        {title}
                    </motion.div>
                )}
            </motion.div>
        </Link>
    );
}
