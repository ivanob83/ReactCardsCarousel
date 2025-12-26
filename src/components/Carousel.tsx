import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Card from "./Card";

interface CarouselCardData {
    id: number;
    title: string;
    description: string;
    buttonText?: string;
}

interface CarouselProps {
    cards: CarouselCardData[];
}

function Carousel({ cards }: CarouselProps) {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="carousel-container">
            <Swiper
                modules={[Pagination]}
                spaceBetween={20}
                slidesPerView={1.5}
                centeredSlides={false}
                pagination={{
                    clickable: true,
                    type: "bullets",
                }}
                onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                grabCursor={true}
                touchEventsTarget="container"
                className="swiper-container"
            >
                {cards.map((card) => (
                    <SwiperSlide key={card.id}>
                        <Card
                            title={card.title}
                            description={card.description}
                            buttonText={card.buttonText}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default Carousel;
