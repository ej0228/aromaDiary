import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { Oil } from '../types/oil';
import { styles } from '../styles/styles';
import { OilIcon } from '../components/OilIcon';

interface SelectionScreenProps {
    consciousAvailable: Oil[];
    unconsciousAvailable: Oil[];
    consciousSelected: Oil[];
    unconsciousSelected: Oil[];
    onToggleOil: (oil: Oil, category: 'conscious' | 'unconscious') => void;
    onShowResults: () => void;
}

export const SelectionScreen: React.FC<SelectionScreenProps> = ({
    consciousAvailable,
    unconsciousAvailable,
    consciousSelected,
    unconsciousSelected,
    onToggleOil,
    onShowResults,
}) => {
    const [notes, setNotes] = useState('');

    return (
        <ScrollView style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>의식 (Conscious)</Text>
                <Text style={styles.sectionSubtitle}>현재 내가 필요하다고 생각하는 향을 순서대로 선택해주세요.</Text>
                <View style={styles.selectionArea}>
                    {consciousSelected.length === 0 ?
                        (<View style={styles.emptyList}><Text style={styles.emptyText}>오일을 선택해주세요</Text></View>) :
                        (consciousSelected.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.selectedItemContainer}
                                onPress={() => onToggleOil(item, 'conscious')}
                            >
                                <View style={{ ...styles.oilIcon, backgroundColor: item.color, width: 60, height: 60 }}>
                                    <Text style={{ ...styles.oilIconText, fontSize: 12 }}>{item.name}</Text>
                                </View>
                            </TouchableOpacity>
                        )))
                    }
                </View>
                <View style={styles.availableOils}>
                    {consciousAvailable.map(oil => (
                        <OilIcon key={oil.id} oil={oil} onPress={() => onToggleOil(oil, 'conscious')} />
                    ))}
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>무의식 (Unconscious)</Text>
                <Text style={styles.sectionSubtitle}>이유는 모르지만 마음이 끌리는 향을 순서대로 선택해주세요.</Text>
                <View style={styles.selectionArea}>
                    {unconsciousSelected.length === 0 ?
                        (<View style={styles.emptyList}><Text style={styles.emptyText}>오일을 선택해주세요</Text></View>) :
                        (unconsciousSelected.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.selectedItemContainer}
                                onPress={() => onToggleOil(item, 'unconscious')}
                            >
                                <View style={{ ...styles.oilIcon, backgroundColor: item.color, width: 60, height: 60 }}>
                                    <Text style={{ ...styles.oilIconText, fontSize: 12 }}>{item.name}</Text>
                                </View>
                            </TouchableOpacity>
                        )))
                    }
                </View>
                <View style={styles.availableOils}>
                    {unconsciousAvailable.map(oil => (
                        <OilIcon key={oil.id} oil={oil} onPress={() => onToggleOil(oil, 'unconscious')} />
                    ))}
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>특이사항 노트</Text>
                <TextInput
                    style={styles.notesInput}
                    placeholder="오늘의 컨디션이나 특별한 상황을 기록해보세요."
                    value={notes}
                    onChangeText={setNotes}
                    multiline
                />
            </View>

            <TouchableOpacity style={styles.mainButton} onPress={onShowResults}>
                <Text style={styles.mainButtonText}>결과 보기</Text>
            </TouchableOpacity>
        </ScrollView>
    );
};

