
import { Performer } from './types';

export const COLORS = {
  black: '#0A0A0A',
  white: '#F5F5F7',
  gray: '#2D2D2D',
  gold: '#C5A059',
};

export const PERFORMERS: Performer[] = [
  {
    id: '1',
    name: 'Elena Rostova',
    category: '现代舞 / Contemporary',
    tags: ['空灵 / Ethereal', '流动 / Fluid', '力量 / Strength'],
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1000&auto=format&fit=crop',
    height: '172cm',
    brands: ['Vogue', 'Cartier'],
    description: 'A pioneer of neo-contemporary movement, Elena blends classical precision with raw emotive power. | 新当代运动先锋，将古典的精准与原始的情感张力融为一体。'
  },
  {
    id: '2',
    name: 'Julian Chen',
    category: '先锋艺术 / Avant-garde',
    tags: ['建筑感 / Architecture', '冲击力 / Impact', '静谧 / Silence'],
    image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?q=80&w=1000&auto=format&fit=crop',
    height: '185cm',
    brands: ['Nike Lab', 'Tesla'],
    description: 'Exploring the boundary between human form and industrial design. | 探索人体形态与工业设计之间的边界。'
  },
  {
    id: '3',
    name: 'Sasha V',
    category: '实验足尖 / Experimental Ballet',
    tags: ['光影 / Shadow', '节拍 / Tempo', '优雅 / Grace'],
    image: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?q=80&w=1000&auto=format&fit=crop',
    height: '168cm',
    brands: ['Dior', 'Chanel'],
    description: 'Redefining the en pointe technique for the digital age. | 为数字时代重新定义足尖技艺。'
  },
  {
    id: '4',
    name: 'Marcus Thorne',
    category: '城市融合 / Urban Fusion',
    tags: ['动能 / Kinetic', '原生 / Raw', '律动 / Rhythm'],
    image: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?q=80&w=1000&auto=format&fit=crop',
    height: '180cm',
    brands: ['Adidas', 'Beats'],
    description: 'High-octane performances that translate street energy into luxury stagecraft. | 极具爆发力的表演，将街头能量转化为奢侈品级别的舞台艺术。'
  },
  {
    id: '5',
    name: 'Clara Moon',
    category: '极简主义 / Traditional Minimalist',
    tags: ['文化 / Culture', '禅定 / Stillness', '流转 / Flow'],
    image: 'https://images.unsplash.com/photo-1502519144081-acca18599776?q=80&w=1000&auto=format&fit=crop',
    height: '165cm',
    brands: ['Hermès', 'Aman'],
    description: 'Bringing ancient movement philosophies into contemporary commercial spaces. | 将古老的动作哲学带入当代商业空间。'
  },
  {
    id: '6',
    name: 'Dimitri Kozlov',
    category: '电影感表演 / Cinematic Performance',
    tags: ['戏剧 / Drama', '重心 / Gravity', '精准 / Precision'],
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1000&auto=format&fit=crop',
    height: '188cm',
    brands: ['BMW', 'IWC'],
    description: 'Specializes in high-scale brand launches requiring intense physical presence. | 擅长需要极强身体存在感的大规模品牌发布会。'
  }
];
