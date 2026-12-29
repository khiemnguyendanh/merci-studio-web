import { describe, expect, it } from 'vitest';
import { feedbackFromManifest } from './feedback';

describe('feedbackFromManifest', () => {
  it('phân loại theo tên file và để thẻ lặp người cũ xuống cuối', () => {
    const list = feedbackFromManifest([
      { name: 'feedback_01.png', src: 'a' },
      { name: 'the-001-khach.jpg', src: 'b', thumb: 'b_t' },
      { name: 'the-019-binh-luan.jpg', src: 'c' },
      { name: 'the-031-them-khach.jpg', src: 'd' },
      { name: 'the-040-them-binh-luan.jpg', src: 'e' },
      null,
      { name: 'x.png' }
    ])!;
    expect(list.map((f) => f.src)).toEqual(['b', 'c', 'a', 'd', 'e']);
    expect(list.filter((f) => f.comment).map((f) => f.src)).toEqual(['c', 'e']);
    expect(list.filter((f) => f.extra).map((f) => f.src)).toEqual(['d', 'e']);
    expect(list[2]).toMatchObject({ no: 1, alt: 'Tin nhắn cảm ơn của khách hàng Merci Studio số 1' });
    expect(list[2].card).toBeUndefined();
  });

  it('không có ảnh hợp lệ thì trả null để dùng bộ dự phòng', () => {
    expect(feedbackFromManifest(undefined)).toBeNull();
    expect(feedbackFromManifest([])).toBeNull();
  });
});
