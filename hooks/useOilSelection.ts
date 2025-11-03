import { useState } from 'react';
import { Oil } from '../types/oil';
import { CONSCIOUS_OILS_DATA, UNCONSCIOUS_OILS_DATA } from '../data/oils';

export const useOilSelection = () => {
    const [consciousAvailable, setConsciousAvailable] = useState<Oil[]>(CONSCIOUS_OILS_DATA);
    const [unconsciousAvailable, setUnconsciousAvailable] = useState<Oil[]>(UNCONSCIOUS_OILS_DATA);
    const [consciousSelected, setConsciousSelected] = useState<Oil[]>([]);
    const [unconsciousSelected, setUnconsciousSelected] = useState<Oil[]>([]);

    const handleToggleOil = (oil: Oil, category: 'conscious' | 'unconscious') => {
        if (category === 'conscious') {
            const isSelected = consciousSelected.some(o => o.id === oil.id);
            if (isSelected) {
                setConsciousSelected(prev => prev.filter(o => o.id !== oil.id));
                setConsciousAvailable(prev => [...prev, oil].sort((a, b) =>
                    CONSCIOUS_OILS_DATA.findIndex(d => d.id === a.id) - CONSCIOUS_OILS_DATA.findIndex(d => d.id === b.id)
                ));
            } else {
                setConsciousSelected(prev => [...prev, oil]);
                setConsciousAvailable(prev => prev.filter(o => o.id !== oil.id));
            }
        } else {
            const isSelected = unconsciousSelected.some(o => o.id === oil.id);
            if (isSelected) {
                setUnconsciousSelected(prev => prev.filter(o => o.id !== oil.id));
                setUnconsciousAvailable(prev => [...prev, oil].sort((a, b) =>
                    UNCONSCIOUS_OILS_DATA.findIndex(d => d.id === a.id) - UNCONSCIOUS_OILS_DATA.findIndex(d => d.id === b.id)
                ));
            } else {
                setUnconsciousSelected(prev => [...prev, oil]);
                setUnconsciousAvailable(prev => prev.filter(o => o.id !== oil.id));
            }
        }
    };

    return {
        consciousAvailable,
        unconsciousAvailable,
        consciousSelected,
        unconsciousSelected,
        handleToggleOil,
    };
};

