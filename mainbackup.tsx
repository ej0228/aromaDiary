import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, TextInput, ScrollView, StyleSheet, SafeAreaView } from 'react-native';

// --- 데이터 및 타입 정의 --- //

type Oil = {
    id: string;
    name: string;
    color: string;
    keywords: string[];
};

const CONSCIOUS_OILS_DATA: Oil[] = [
    { id: 'serenity', name: '세레니티', color: '#8e7cc3', keywords: ['진정', '평온', '안정'] },
    { id: 'elevation', name: '엘리베이트', color: '#4fc3f7', keywords: ['활력', '기쁨', '긍정'] },
    { id: 'citrus_bliss', name: '시트러스', color: '#ffb74d', keywords: ['행복', '에너지', '상쾌'] },
    { id: 'balance', name: '밸런스', color: '#4db6ac', keywords: ['균형', '조화', '차분'] },
];

const UNCONSCIOUS_OILS_DATA: Oil[] = [
    { id: 'passion', name: '패션', color: '#f06292', keywords: ['열정', '영감', '흥미'] },
    { id: 'cheer', name: '치어', color: '#fff176', keywords: ['응원', '밝음', '낙관'] },
    { id: 'motivate', name: '모티베이트', color: '#ff8a65', keywords: ['동기부여', '자신감', '용기'] },
    { id: 'peace', name: '피스', color: '#64b5f6', keywords: ['평화', '안심', '위안'] },
    { id: 'console', name: '콘솔', color: '#90a4ae', keywords: ['위로', '치유', '희망'] },
    { id: 'forgive', name: '포기브', color: '#a5d6a7', keywords: ['용서', '내려놓음', '해방'] },
];

// --- React Native 스타일 --- //

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f8f7fa',
    },
    container: {
        padding: 20,
        flex: 1,
    },
    pageTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 20,
    },
    section: {
        marginBottom: 30,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 15,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    sectionSubtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 15,
    },
    selectionArea: {
        minHeight: 90,
        backgroundColor: '#f8f7fa',
        borderRadius: 8,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: '#ddd',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        flexWrap: 'wrap',
    },
    emptyList: {
        width: '100%',
        alignItems: 'center',
    },
    emptyText: {
        color: '#aaa',
        fontSize: 14,
    },
    availableOils: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginTop: 15,
        gap: 10,
    },
    iconContainer: {
        alignItems: 'center',
        margin: 5,
    },
    oilIcon: {
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    oilIconText: {
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    selectedItemContainer: {
        padding: 5,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notesInput: {
        backgroundColor: '#f8f7fa',
        borderRadius: 8,
        height: 100,
        padding: 15,
        fontSize: 14,
        borderWidth: 1,
        borderColor: '#eee',
        textAlignVertical: 'top',
    },
    mainButton: {
        backgroundColor: '#8e7cc3',
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
    },
    mainButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    resultCard: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    resultCardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#8e7cc3',
        marginBottom: 15,
    },
    resultOilsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 15,
    },
    resultOilItem: {
        alignItems: 'center',
        width: '23%',
        minWidth: 80,
    },
    resultRank: {
        position: 'absolute',
        top: -5,
        left: -5,
        backgroundColor: '#8e7cc3',
        color: 'white',
        width: 20,
        height: 20,
        borderRadius: 10,
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 12,
        lineHeight: 20,
        zIndex: 1,
    },
    keywordsText: {
        fontSize: 12,
        color: '#555',
        marginTop: 8,
        textAlign: 'center',
        minHeight: 30,
    },
    emptyResultText: {
        color: '#999',
        textAlign: 'center',
        paddingVertical: 10,
    },
    comfortText: {
        fontSize: 15,
        lineHeight: 24,
        color: '#444',
    },
    suggestionText: {
        fontSize: 15,
        lineHeight: 27,
        color: '#444',
    },
    buttonGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
        gap: 10,
    },
    subButton: {
        flex: 1,
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
    },
    subButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

// --- 컴포넌트 --- //

const OilIcon = ({ oil, onPress, small = false }: { oil: Oil; onPress: () => void; small?: boolean }) => (
    <TouchableOpacity onPress={onPress} style={styles.iconContainer}>
        <View style={{
            ...styles.oilIcon,
            backgroundColor: oil.color,
            width: small ? 50 : 70,
            height: small ? 50 : 70
        }}>
            <Text style={{ ...styles.oilIconText, fontSize: small ? 10 : 12 }}>{oil.name}</Text>
        </View>
    </TouchableOpacity>
);

const ResultCard = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={styles.resultCard}>
        <Text style={styles.resultCardTitle}>{title}</Text>
        <View>
            {children}
        </View>
    </View>
);


// --- 메인 앱 컴포넌트 --- //

export default function MainScreen() {
    const [view, setView] = useState<'selection' | 'results'>('selection');

    const [consciousAvailable, setConsciousAvailable] = useState<Oil[]>(CONSCIOUS_OILS_DATA);
    const [unconsciousAvailable, setUnconsciousAvailable] = useState<Oil[]>(UNCONSCIOUS_OILS_DATA);

    const [consciousSelected, setConsciousSelected] = useState<Oil[]>([]);
    const [unconsciousSelected, setUnconsciousSelected] = useState<Oil[]>([]);

    const [notes, setNotes] = useState('');

    const handleToggleOil = (oil: Oil, category: 'conscious' | 'unconscious') => {
        if (category === 'conscious') {
            const isSelected = consciousSelected.some(o => o.id === oil.id);
            if (isSelected) {
                setConsciousSelected(prev => prev.filter(o => o.id !== oil.id));
                setConsciousAvailable(prev => [...prev, oil].sort((a, b) => CONSCIOUS_OILS_DATA.findIndex(d => d.id === a.id) - CONSCIOUS_OILS_DATA.findIndex(d => d.id === b.id)));
            } else {
                setConsciousSelected(prev => [...prev, oil]);
                setConsciousAvailable(prev => prev.filter(o => o.id !== oil.id));
            }
        } else {
            const isSelected = unconsciousSelected.some(o => o.id === oil.id);
            if (isSelected) {
                setUnconsciousSelected(prev => prev.filter(o => o.id !== oil.id));
                setUnconsciousAvailable(prev => [...prev, oil].sort((a, b) => UNCONSCIOUS_OILS_DATA.findIndex(d => d.id === a.id) - UNCONSCIOUS_OILS_DATA.findIndex(d => d.id === b.id)));
            } else {
                setUnconsciousSelected(prev => [...prev, oil]);
                setUnconsciousAvailable(prev => prev.filter(o => o.id !== oil.id));
            }
        }
    };


    const renderSelectionScreen = () => (
        <ScrollView style={styles.container}>
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>의식 (Conscious)</Text>
                <Text style={styles.sectionSubtitle}>현재 내가 필요하다고 생각하는 향을 순서대로 선택해주세요.</Text>
                <View style={styles.selectionArea}>
                    {consciousSelected.length === 0 ?
                        (<View style={styles.emptyList}><Text style={styles.emptyText}>오일을 선택해주세요</Text></View>) :
                        (consciousSelected.map((item, index) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.selectedItemContainer}
                                onPress={() => handleToggleOil(item, 'conscious')}
                            >
                                <View style={{ ...styles.oilIcon, backgroundColor: item.color, width: 60, height: 60 }}>
                                    <Text style={{ ...styles.oilIconText, fontSize: 12 }}>{item.name}</Text>
                                </View>
                            </TouchableOpacity>
                        )))
                    }
                </View>
                <View style={styles.availableOils}>
                    {consciousAvailable.map(oil => <OilIcon key={oil.id} oil={oil} onPress={() => handleToggleOil(oil, 'conscious')} />)}
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>무의식 (Unconscious)</Text>
                <Text style={styles.sectionSubtitle}>이유는 모르지만 마음이 끌리는 향을 순서대로 선택해주세요.</Text>
                <View style={styles.selectionArea}>
                    {unconsciousSelected.length === 0 ?
                        (<View style={styles.emptyList}><Text style={styles.emptyText}>오일을 선택해주세요</Text></View>) :
                        (unconsciousSelected.map((item, index) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.selectedItemContainer}
                                onPress={() => handleToggleOil(item, 'unconscious')}
                            >
                                <View style={{ ...styles.oilIcon, backgroundColor: item.color, width: 60, height: 60 }}>
                                    <Text style={{ ...styles.oilIconText, fontSize: 12 }}>{item.name}</Text>
                                </View>
                            </TouchableOpacity>
                        )))
                    }
                </View>
                <View style={styles.availableOils}>
                    {unconsciousAvailable.map(oil => <OilIcon key={oil.id} oil={oil} onPress={() => handleToggleOil(oil, 'unconscious')} />)}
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

            <TouchableOpacity style={styles.mainButton} onPress={() => setView('results')}>
                <Text style={styles.mainButtonText}>결과 보기</Text>
            </TouchableOpacity>
        </ScrollView>
    );

    const renderResultsScreen = () => (
        <ScrollView style={styles.container}>
            <Text style={styles.pageTitle}>셀프 체크 결과</Text>
            <ResultCard title="의식의 선택: 내가 나에게 건네는 메시지">
                {consciousSelected.length > 0 ? (
                    <View style={styles.resultOilsContainer}>
                        {consciousSelected.map((oil, index) => (
                            <View key={oil.id} style={styles.resultOilItem}>
                                <Text style={styles.resultRank}>{index + 1}</Text>
                                <View style={{ ...styles.oilIcon, backgroundColor: oil.color, width: 50, height: 50 }}>
                                    <Text style={{ ...styles.oilIconText, fontSize: 10 }}>{oil.name}</Text>
                                </View>
                                <Text style={styles.keywordsText}>{oil.keywords.join(', ')}</Text>
                            </View>
                        ))}
                    </View>
                ) : <Text style={styles.emptyResultText}>선택한 오일이 없습니다.</Text>}
            </ResultCard>

            <ResultCard title="무의식의 선택: 내면의 목소리">
                {unconsciousSelected.length > 0 ? (
                    <View style={styles.resultOilsContainer}>
                        {unconsciousSelected.map((oil, index) => (
                            <View key={oil.id} style={styles.resultOilItem}>
                                <Text style={styles.resultRank}>{index + 1}</Text>
                                <View style={{ ...styles.oilIcon, backgroundColor: oil.color, width: 50, height: 50 }}>
                                    <Text style={{ ...styles.oilIconText, fontSize: 10 }}>{oil.name}</Text>
                                </View>
                                <Text style={styles.keywordsText}>{oil.keywords.join(', ')}</Text>
                            </View>
                        ))}
                    </View>
                ) : <Text style={styles.emptyResultText}>선택한 오일이 없습니다.</Text>}
            </ResultCard>

            <ResultCard title="당신을 위한 위로의 메시지">
                <Text style={styles.comfortText}>
                    오늘 당신의 선택은 현재의 마음 상태를 섬세하게 보여주고 있어요.
                    스스로를 돌보고자 하는 의식적인 노력과, 마음 깊은 곳에서 보내는 신호 모두 소중한 당신의 일부입니다.
                    어떤 향을 골랐든, 당신은 이미 자신을 위한 최고의 치유를 시작했습니다.
                </Text>
            </ResultCard>

            <ResultCard title="오늘의 아로마 루틴 제안">
                <Text style={styles.suggestionText}>
                    • 아침: 활기찬 시작을 위해 모티베이트나 시트러스 블리스를 손목에 한 방울 떨어뜨려 향을 맡아보세요.{'\n'}
                    • 낮: 마음의 균형이 필요할 때 밸런스 오일을 디퓨징하여 안정감을 더해보세요.{'\n'}
                    • 저녁: 편안한 휴식을 위해 세레니티나 피스 오일을 베개에 살짝 묻혀 숙면을 유도해보세요.
                </Text>
            </ResultCard>

            <View style={styles.buttonGroup}>
                <TouchableOpacity style={{ ...styles.subButton, backgroundColor: '#a5a5a5' }} onPress={() => setView('selection')}>
                    <Text style={styles.subButtonText}>다시하기</Text>
                </TouchableOpacity>
                <TouchableOpacity style={{ ...styles.subButton, backgroundColor: '#8e7cc3' }}>
                    <Text style={styles.subButtonText}>저장하기</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            {view === 'selection' ? renderSelectionScreen() : renderResultsScreen()}
        </SafeAreaView>
    );
}

