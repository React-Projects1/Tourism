import React from 'react';
import { Star, Calendar, User } from 'react-feather';
import { Card, CardBody } from 'reactstrap';

const Review = ({ data }) => {
    const dummyData = [
        {
            id: 1,
            craeted_by_name: "محمد أحمد",
            craeted_by_img: "https://picsum.photos/seed/user1/50/50",
            rate: 4,
            created_at: "2025-12-14",
            text: "هذا تعليق تجريبي على المنتج لتوضيح شكل البطاقة.",

        },
        {
            id: 2,
            craeted_by_name: "سارة علي",
            craeted_by_img: "https://picsum.photos/seed/user2/50/50",
            rate: 5,
            created_at: "2025-12-13",
            text: "تجربة رائعة جداً، أنصح به. الخدمة كانت ممتازة من البداية إلى النهاية، والاستجابة كانت سريعة جداً. أحببت جودة المنتج وطريقة التعبئة والشحن، بالإضافة إلى دعم العملاء الذي كان متعاوناً للغاية. بالتأكيد سأكرر التجربة وأوصي أصدقائي وعائلتي بهذا المنتج.لذي كان متعاوناً للغاية. بالتأكيد سأكرر التجربة وأوصي أصدقائي وعائلتي بهذا المنتج.لذي كان متعاوناً للغاية. بالتأكيد سأكرر التجربة وأوصي أصدقائي وعائلتي بهذا المنتج.لذي كان متعاوناً للغاية. بالتأكيد سأكرر التجربة وأوصي أصدقائي وعائلتي بهذا المنتج.",
            media: [
                "https://picsum.photos/seed/media3/45/45",
                "https://picsum.photos/seed/media4/45/45",
                "https://picsum.photos/seed/media3/45/45",
                "https://picsum.photos/seed/media4/45/45",
                "https://picsum.photos/seed/media5/45/45"
            ]
        },
        {
            id: 3,
            craeted_by_name: "أحمد يوسف",
            craeted_by_img: "https://picsum.photos/seed/user3/50/50",
            rate: 3,
            created_at: "2025-12-12",
            text: "التجربة متوسطة، بعض الأشياء تحتاج للتحسين.",
            media: [
                "https://picsum.photos/seed/media6/45/45"
            ]
        }
    ];

    const reviews = data;

    return (
        <div
            className="reviews-scroll-container"
            style={{
                display: 'flex',
                overflowX: 'auto',
                gap: '16px',
                padding: '10px 0',
                scrollSnapType: 'x mandatory',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
            }}
        >
            <style>{`
                .reviews-scroll-container::-webkit-scrollbar { display: none; }
            `}</style>

            {reviews.map((review) => (
                <Card
                    key={review.id}
                    className="border shadow-none mb-1"
                    style={{
                        minWidth: '320px',
                        maxWidth: '320px',
                        scrollSnapAlign: 'start',
                        borderRadius: '12px',
                        backgroundColor: '#fafafa',
                        flexShrink: 0,
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <CardBody className="p-1 d-flex flex-column" style={{ height: '100%' }}>

                        <div className="d-flex justify-content-between align-items-center mb-1">
                            <div className="d-flex align-items-center gap-1">
                                <div
                                    className="rounded-circle d-flex align-items-center justify-content-center "
                                    style={{ width: '35px', height: '35px', backgroundColor: '#f0f0f0', overflow: 'hidden', flexShrink: 0 }}
                                >
                                    {review.craeted_by_img ? (
                                        <img src={review.craeted_by_img} alt={review.craeted_by_name} className="w-100 h-100 object-fit-cover" />
                                    ) : (
                                        <User size={16} className="text-secondary" />
                                    )}
                                </div>
                                <div>
                                    <h6 className="mb-0 fw-bolder text-dark" style={{ fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '120px' }}>
                                        {review.craeted_by_name}
                                    </h6>
                                    <div className="d-flex align-items-center" style={{ gap: '3px' }}>
                                        {[1, 2, 3, 4, 5].map((i) => (
                                            <Star key={i} size={10} fill={i <= review.rate ? "#FFB400" : "none"} stroke={i <= review.rate ? "#FFB400" : "#babfc7"} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="text-muted d-flex align-items-center" style={{ fontSize: '0.7rem', whiteSpace: 'nowrap', gap: '5px' }}>
                                <span>{review.created_at}</span>
                                <Calendar size={10} />
                            </div>
                        </div>

                        <div
                            style={{
                                flex: 1,
                                overflowY: 'auto',
                                paddingRight: '4px',
                                maxHeight: '4rem',
                            }}
                            className='custom-scroll'
                        >
                            <p
                                className="text-secondary"
                                style={{
                                    fontSize: '0.8rem',
                                    lineHeight: '1.3rem',
                                    color: '#6e6b7b',
                                    margin: 0,
                                    wordBreak: 'break-word'
                                }}
                            >
                                {review.text}
                            </p>
                        </div>

                        {review.media && review.media.length > 0 && (
                            <div
                                className="d-flex gap-1 mt-1 pt-50"
                                style={{
                                    height: '50px',
                                    borderTop: '1px solid #eee',
                                    overflowX: 'auto',
                                    flexWrap: 'nowrap',
                                    scrollSnapType: 'x mandatory',
                                }}
                            >
                                {review.media.map((mediaItem, index) => (
                                    <div
                                        key={index}
                                        className="rounded overflow-hidden border"
                                        style={{
                                            width: '45px',
                                            height: '45px',
                                            flexShrink: 0,
                                            scrollSnapAlign: 'start',
                                        }}
                                    >
                                        <img
                                            src={mediaItem.media_url}
                                            alt="review-thumb"
                                            className="w-100 h-100 object-fit-cover"
                                        />
                                    </div>
                                ))}
                                <style>{`
                                    .d-flex::-webkit-scrollbar { display: none; }
                                    .d-flex { scrollbar-width: none; -ms-overflow-style: none; }
                                `}</style>
                            </div>
                        )}

                    </CardBody>
                </Card>
            ))}
        </div>
    );
};

export default Review;
