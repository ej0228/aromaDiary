import React, { useState } from 'react';
import { SafeAreaView } from 'react-native';
import { styles } from './styles/styles';
import { useOilSelection } from './hooks/useOilSelection';
import { SelectionScreen } from './screens/SelectionScreen';
import { ResultsScreen } from './screens/ResultsScreen';

export default function MainScreen() {
    const [view, setView] = useState<'selection' | 'results'>('selection');

    const {
        consciousAvailable,
        unconsciousAvailable,
        consciousSelected,
        unconsciousSelected,
        handleToggleOil,
    } = useOilSelection();

    const handleShowResults = () => {
        setView('results');
    };

    const handleBackToSelection = () => {
        setView('selection');
    };

    const handleSave = () => {
        // TODO: 저장 기능 구현
        console.log('저장하기');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            {view === 'selection' ? (
                <SelectionScreen
                    consciousAvailable={consciousAvailable}
                    unconsciousAvailable={unconsciousAvailable}
                    consciousSelected={consciousSelected}
                    unconsciousSelected={unconsciousSelected}
                    onToggleOil={handleToggleOil}
                    onShowResults={handleShowResults}
                />
            ) : (
                <ResultsScreen
                    consciousSelected={consciousSelected}
                    unconsciousSelected={unconsciousSelected}
                    onBackToSelection={handleBackToSelection}
                    onSave={handleSave}
                />
            )}
        </SafeAreaView>
    );
}
