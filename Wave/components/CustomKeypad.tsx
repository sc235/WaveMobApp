import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Delete } from 'lucide-react-native';
import { Colors } from '../constants/Colors';

interface CustomKeypadProps {
  onPressNumber: (num: string) => void;
  onPressBackspace: () => void;
}

export default function CustomKeypad({ onPressNumber, onPressBackspace }: CustomKeypadProps) {
  const rows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['', '0', 'delete'],
  ];

  return (
    <View style={styles.container}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key) => {
            if (key === '') {
              return <View key="empty" style={styles.keyContainer} />;
            }
            if (key === 'delete') {
              return (
                <TouchableOpacity
                  key="delete"
                  style={styles.keyContainer}
                  onPress={onPressBackspace}
                >
                  <Delete color={Colors.text} size={28} />
                </TouchableOpacity>
              );
            }
            return (
              <TouchableOpacity
                key={key}
                style={styles.keyContainer}
                onPress={() => onPressNumber(key)}
              >
                <Text style={styles.keyText}>{key}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  keyContainer: {
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 35,
  },
  keyText: {
    fontSize: 28,
    fontWeight: '400',
    color: Colors.text,
  },
});
