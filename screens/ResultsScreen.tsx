import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Oil } from '../types/oil';
import { styles } from '../styles/styles';
import { ResultCard } from '../components/ResultCard';

interface ResultsScreenProps {
    consciousSelected: Oil[];
    unconsciousSelected: Oil[];
    onBackToSelection: () => void;
    onSave: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
    consciousSelected,
    unconsciousSelected,
    onBackToSelection,
    onSave,
}) => {
    return (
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
                ) : (
                    <Text style={styles.emptyResultText}>선택한 오일이 없습니다.</Text>
                )}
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
                ) : (
                    <Text style={styles.emptyResultText}>선택한 오일이 없습니다.</Text>
                )}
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
                <TouchableOpacity
                    style={{ ...styles.subButton, backgroundColor: '#a5a5a5' }}
                    onPress={onBackToSelection}
                >
                    <Text style={styles.subButtonText}>다시하기</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={{ ...styles.subButton, backgroundColor: '#8e7cc3' }}
                    onPress={onSave}
                >
                    <Text style={styles.subButtonText}>저장하기</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

