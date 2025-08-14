
import React, { useState, useEffect, useCallback } from 'react';
import { fetchCards, createVirtualCard, updateCardStatus, updateCardLimit } from '../services/mockApi';
import type { Card as CardType } from '../types';
import { CardStatus } from '../types';
import Card from './common/Card';
import Button from './common/Button';

const VisaLogo = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-auto" viewBox="0 0 384 121.3">
        <path fill="#1a2a4c" d="M372.2 121.3H291.6L196.1 0h81.2l94.9 121.3zM161.4 121.3L66.5 0H0l123.9 121.3h37.5zM259.5 80.6c0-11.8 7.3-17.7 18.2-22.3 8-3.4 11.2-5.7 11.2-8.8 0-4.6-5.1-7.2-11.7-7.2-8.3 0-13.3 2.1-17.3 4l-4.2-22.2c5.4-1.8 14.2-3.1 23.9-3.1 24.3 0 40.2 11.5 40.3 28.1 0 11.2-6.5 17.5-17.5 22.3-7.5 3.3-10.4 5.4-10.4 8.6 0 2.5 2.5 5.7 10.9 5.7 6.9 0 13.9-2.1 18.2-4.6l4.2 22.2c-5.7 2.3-16.4 4-27.1 4-26.1 0-43-11.8-43-29.6z" />
    </svg>
);

const PhysicalCard: React.FC<{ card: CardType, onUpdate: () => void }> = ({ card, onUpdate }) => {
    const handleToggleFreeze = async () => {
        const newStatus = card.status === CardStatus.FROZEN ? CardStatus.ACTIVE : CardStatus.FROZEN;
        await updateCardStatus(card.id, newStatus);
        onUpdate();
    };

    return (
        <div className="relative w-full max-w-sm aspect-[1.586] bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl p-6 text-white shadow-2xl flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-center">
                    <span className="text-xl font-bold">FAV Bank</span>
                    <VisaLogo />
                </div>
            </div>
            <div className="text-center font-mono text-xl md:text-2xl tracking-widest">
                **** **** **** {card.lastFour}
            </div>
            <div className="flex justify-between items-end font-mono text-sm">
                <div>
                    <p className="text-xs">Card Holder</p>
                    <p>Alex Doe</p>
                </div>
                <div>
                    <p className="text-xs">Expires</p>
                    <p>{card.expiry}</p>
                </div>
            </div>
            <div className="absolute top-4 right-4 text-xs font-semibold px-2 py-1 rounded-full"
                style={{ backgroundColor: card.status === CardStatus.ACTIVE ? '#50d890' : '#f87171', color: '#1a2a4c' }}>
                {card.status}
            </div>
            <button onClick={handleToggleFreeze} className="absolute bottom-4 right-4 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30 transition-colors">
                {card.status === CardStatus.FROZEN ? 'Unfreeze' : 'Freeze'}
            </button>
        </div>
    );
};

const Cards: React.FC = () => {
    const [cards, setCards] = useState<CardType[]>([]);
    const [loading, setLoading] = useState(true);

    const loadCards = useCallback(async () => {
        setLoading(true);
        const fetchedCards = await fetchCards();
        setCards(fetchedCards);
        setLoading(false);
    }, []);

    useEffect(() => {
        loadCards();
    }, [loadCards]);

    const handleCreateCard = async () => {
        await createVirtualCard();
        loadCards();
    };
    
    if (loading) return <div className="text-center p-10">Loading Cards...</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-primary">Your Cards</h2>
                <Button onClick={handleCreateCard}>+ Create Virtual Card</Button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {cards.map(card => (
                    <PhysicalCard key={card.id} card={card} onUpdate={loadCards} />
                ))}
            </div>
        </div>
    );
};

export default Cards;
