import { Box, Grid, IconButton } from "@mui/material";
import { useEffect, useState } from "react";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

interface CarouselItem {
    imgSrc: string;
    url: string;
}

interface CarouselProps {
    items: CarouselItem[];
    height?: number;
}

const Carousel = ( props : CarouselProps) => {
    const { items, height = 300 } = props;
    const [index, setIndex] = useState(0);

    const handlePrev = () => {
        setIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
    };

    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 5000);

        return () => clearInterval(interval);
    }, [items.length]);


    return (
        <Box sx={{ position: "relative", width: "100%", minWidth: 200, margin: "auto" }}>

            {/* Image */}
            <Box
                sx={{
                    overflow: "hidden",
                    width: "100%",
                    height: `${height}px`,
                    borderRadius: 4
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        width: `${items.length * 100}%`,
                        transform: `translateX(-${index * (100 / items.length)}%)`,
                        transition: "transform 0.5s ease-in-out"
                    }}
                >
                    {items.map((item, i) => (
                        <Box
                            key={i}
                            component="a"
                            href={item.url}
                            sx={{
                                width: `${100 / items.length}%`,
                                flexShrink: 0
                            }}
                        >
                            <Box
                                component="img"
                                src={item.imgSrc}
                                alt={`carousel-${i}`}
                                sx={{
                                    width: "100%",
                                    height: `${height}px`,
                                    objectFit: "cover"
                                }}
                            />
                        </Box>
                    ))}
                </Box>
            </Box>

            {/* Prev Button */}
            <IconButton
                onClick={handlePrev}
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: 10,
                    transform: "translateY(-50%)",
                    backgroundColor: "rgba(0,0,0,0.3)",
                    color: "#fff"
                }}
            >
                <ArrowBackIosNewIcon />
            </IconButton>

            {/* Next Button */}
            <IconButton
                onClick={handleNext}
                sx={{
                    position: "absolute",
                    top: "50%",
                    right: 10,
                    transform: "translateY(-50%)",
                    backgroundColor: "rgba(0,0,0,0.3)",
                    color: "#fff"
                }}
            >
                <ArrowForwardIosIcon />
            </IconButton>

            {/* Indicator */}
            <Box
                sx={{
                    position: "absolute",
                    bottom: 10,
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    gap: 1
                }}
            >
                {items.map((_, i) => (
                    <Box
                        key={i}
                        sx={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            backgroundColor: i === index ? "#fff" : "rgba(255,255,255,0.5)"
                        }}
                    />
                ))}
            </Box>
        </Box>
    );
};

export default Carousel;