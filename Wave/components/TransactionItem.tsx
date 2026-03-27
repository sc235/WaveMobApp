import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../constants/Colors';

interface Transaction {
  id: string;
  title: string;
  type: string;
  date: string;
  amount: number;
  status: string;
  icon: React.ReactNode;
  iconBg: string;
}

interface TransactionItemProps {
  transaction: Transaction;
  onPress?: () => void;
}

export default function TransactionItem({ transaction, onPress }: TransactionItemProps) {
  const isPositive = transaction.amount > 0;
  
  // Format amount (e.g., 5000 -> 5,000)
  const formattedAmount = `${isPositive ? '+' : ''}${transaction.amount.toLocaleString('en-US')}`.replace(/,/g, ',') + ' F';

  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container style={styles.container} onPress={onPress}>
      <View style={[styles.iconContainer, { backgroundColor: transaction.iconBg }]}>
        {transaction.icon}
      </View>
      
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{transaction.title}</Text>
        <Text style={styles.subtitle}>{transaction.type} • {transaction.date}</Text>
      </View>
      
      <View style={styles.amountContainer}>
        <Text style={[styles.amount, { color: isPositive ? Colors.success : Colors.black }]}>
          {formattedAmount}
        </Text>
        <Text style={styles.status}>{transaction.status}</Text>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  detailsContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.gray,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  status: {
    fontSize: 12,
    color: Colors.gray,
  },
});
