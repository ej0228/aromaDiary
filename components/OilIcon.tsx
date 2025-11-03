import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Oil } from '../types/oil';
import { styles } from '../styles/styles';

interface OilIconProps {
    oil: Oil;
    onPress: () => void;
    small?: boolean;
}

export const OilIcon: React.FC<OilIconProps> = ({ oil, onPress, small = false }) => (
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

