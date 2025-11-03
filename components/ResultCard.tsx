import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../styles/styles';

interface ResultCardProps {
    title: string;
    children: React.ReactNode;
}

export const ResultCard: React.FC<ResultCardProps> = ({ title, children }) => (
    <View style={styles.resultCard}>
        <Text style={styles.resultCardTitle}>{title}</Text>
        <View>
            {children}
        </View>
    </View>
);

