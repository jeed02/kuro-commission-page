import Magnetic from "./Magnetic.jsx";
import Card from "./Card.jsx";
import {React, useState} from "react";
import {motion} from "framer-motion";

const Gallery = () => {

    const projects = [
        {
            name: "M@GICAL☆CURE! LOVE ♥ SHOT!",
            client: "Pillowdear",
            description: "Complex MV",
            src: "src/assets/magicalcure.jpg",
            year: 2025
        },
        {
            name: "【DDCB2-R2】曼珠沙華 (Manjushage) / まふまふ",
            client: "Iro",
            description: "Complex MV",
            src: "src/assets/manjushage.jpg",
            year: 2025
        },
        {
            name: "DDCB2-R1】廃墟の国のアリス / まふまふ",
            client: "Iro",
            description: "Complex MV",
            src: "src/assets/alice.jpg",
            year: 2025
        },
        {
            name: "MASAYUME CHASING",
            client: "Kuro",
            description: "Complex MV",
            src: "src/assets/masayume.jpg",
            year: 2025
        },
    ]

    return (
        <section className={"h-screen my-[10vh] flex flex-col justify-center items-center"}>
            <div className="grid grid-cols-1 w-full gap-6 md:grid-cols-2">
                <Card project={projects[0]} />
                <Card project={projects[1]} />
                <Card project={projects[2]} />
                <Card project={projects[3]} />
            </div>
        </section>
    )
}
export default Gallery
