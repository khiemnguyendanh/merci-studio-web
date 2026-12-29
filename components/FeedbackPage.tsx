'use client';

import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import { Reveal, TiltCard } from '@/components/Motion';
import { feedbackImages, type FeedbackImage } from '@/lib/feedback';

const PAGE_SIZE = 24;

function FeedbackGrid({ images, onOpen }: { images: FeedbackImage[]; onOpen: (feedback: FeedbackImage) => void }) {
    const [visible, setVisible] = useState(PAGE_SIZE);
    const left = images.length - visible;
    return (
        <>
            <div className="feedback-page-grid">
                {images.slice(0, visible).map((feedback, index) => (
                    <Reveal key={feedback.src} delay={(index % 3) * 90}>
                        <TiltCard as="button" type="button" onClick={() => onOpen(feedback)} className={feedback.card ? 'feedback-card feedback-card-designed' : 'feedback-card'} style={{ width: '100%' }} aria-label={`Xem ${feedback.alt}`} maxTilt={5} lift={8}>
                            {!feedback.card && <span className="feedback-card-number">{String(feedback.no).padStart(2, '0')}</span>}
                            <Image src={feedback.thumb} alt={feedback.alt} width={680} height={850} unoptimized loading="lazy" className="feedback-card-image" />
                            {!feedback.card && <span className="feedback-card-caption">Tin nhắn của cô dâu chú rể</span>}
                        </TiltCard>
                    </Reveal>
                ))}
            </div>
            {left > 0 && (
                <button type="button" className="feedback-page-more" onClick={() => setVisible((n) => n + PAGE_SIZE)}>
                    Xem thêm {Math.min(PAGE_SIZE, left)} thẻ
                </button>
            )}
        </>
    );
}

export default function FeedbackPage({ images = feedbackImages }: { images?: FeedbackImage[] }) {
    const [activeFeedback, setActiveFeedback] = useState<FeedbackImage | null>(null);

    const fromCustomers = images.filter((feedback) => !feedback.comment);
    const comments = images.filter((feedback) => feedback.comment);

    useEffect(() => {
        if (!activeFeedback) return;
        const previousOverflow = document.body.style.overflow;
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setActiveFeedback(null);
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', closeOnEscape);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', closeOnEscape);
        };
    }, [activeFeedback]);

    return (
        <div className="feedback-page">
            <header className="feedback-page-header">
                <div>
                    <p className="feedback-page-kicker">LOVE NOTES</p>
                    <h1>Những lời thương<br /><em>được gửi lại</em></h1>
                </div>
                <div className="feedback-page-intro">
                    <p>Không có lời giới thiệu nào chân thật hơn cảm nhận của những cô dâu, chú rể đã đồng hành cùng Merci. Mỗi tin nhắn là một kỷ niệm chúng tôi luôn trân trọng.</p>
                    <div className="feedback-page-rating"><span aria-hidden="true">♥</span><i /><small>VÀ CÒN NHIỀU HƠN THẾ</small></div>
                </div>
            </header>

            <FeedbackGrid images={fromCustomers} onOpen={setActiveFeedback} />

            {comments.length > 0 && (
                <section className="feedback-page-comments">
                    <h2>Bình luận trên Facebook</h2>
                    <p>Lời mọi người để lại dưới các bài đăng của Merci. Ảnh trong thẻ là ảnh minh họa, và một người có thể xuất hiện ở vài thẻ.</p>
                    <FeedbackGrid images={comments} onOpen={setActiveFeedback} />
                </section>
            )}

            {/* Đưa ra body: khung trang có transform nên position: fixed bên trong bị lệch khỏi màn hình */}
            {activeFeedback && createPortal(
                <div role="dialog" aria-modal="true" aria-label="Phản hồi của khách hàng Merci Studio" className="feedback-modal" onClick={() => setActiveFeedback(null)}>
                    <button type="button" className="feedback-modal-close" onClick={() => setActiveFeedback(null)} aria-label="Đóng ảnh phản hồi"><span aria-hidden="true">×</span></button>
                    <div className="feedback-modal-frame" onClick={(event) => event.stopPropagation()}>
                        <Image src={activeFeedback.src} alt={activeFeedback.alt} width={1080} height={1350} unoptimized className="feedback-modal-image" priority />
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
}
