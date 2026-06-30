import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, Dimensions, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StudyYear, BookInfo } from '../../data/bookData';
import { DbService } from '../../services/dbService';

const { width } = Dimensions.get('window');
const CARD_W = (width - 60) / 2;

const YEARS: StudyYear[] = ['BDS Year 1', 'BDS Year 2', 'BDS Year 3', 'BDS Year 4', 'MDS'];

function BookCard({ book }: { book: BookInfo }) {
  return (
    <View style={styles.bookCard}>
      <View style={[styles.bookCover, { backgroundColor: book.coverColor }]}>
        <Ionicons name="book" size={32} color="#1E3A4B" style={{ opacity: 0.2 }} />
        <Text style={styles.coverTitle} numberOfLines={3}>{book.title}</Text>
      </View>
      <Text style={styles.bookTitle} numberOfLines={2}>{book.title}</Text>
      <Text style={styles.bookAuthor} numberOfLines={1}>{book.author}</Text>
      <TouchableOpacity 
        style={styles.readBtn}
        onPress={() => {
          // Placeholder action
        }}
      >
        <Text style={styles.readBtnText}>Read Now</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function BooksLibraryScreen() {
  const [activeYear, setActiveYear] = useState<StudyYear>('BDS Year 1');
  const [books, setBooks] = useState<BookInfo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBooks() {
      setLoading(true);
      try {
        const data = await DbService.getBooksByYear(activeYear);
        setBooks(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchBooks();
  }, [activeYear]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Digital Library</Text>
        <Text style={styles.subtitle}>Standard textbooks for your curriculum</Text>
      </View>

      <View style={styles.pillsScrollWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillsScroll}>
          {YEARS.map(year => {
            const isActive = activeYear === year;
            return (
              <TouchableOpacity
                key={year}
                style={[styles.yearPill, isActive && styles.yearPillActive]}
                onPress={() => setActiveYear(year)}
              >
                <Text style={[styles.yearPillText, isActive && styles.yearPillTextActive]}>{year}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#0F3D56" />
            <Text style={styles.loaderText}>Fetching Library...</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {books.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </View>
        )}
        <View style={{ height: 120 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: { padding: 20, paddingBottom: 10 },
  title: { fontSize: 24, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  pillsScrollWrap: { height: 50, marginBottom: 10 },
  pillsScroll: { paddingHorizontal: 20, gap: 10, alignItems: 'center' },
  yearPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },
  yearPillActive: {
    backgroundColor: '#0F3D56',
  },
  yearPillText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  yearPillTextActive: {
    color: '#fff',
  },
  scroll: { paddingHorizontal: 20 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  bookCard: {
    width: CARD_W,
    marginBottom: 8,
  },
  bookCover: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  coverTitle: {
    position: 'absolute',
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '700',
    color: '#1E3A4B',
    paddingHorizontal: 12,
  },
  bookTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
    lineHeight: 18,
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  readBtn: {
    backgroundColor: '#EFF6FF',
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  readBtnText: {
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: '600',
  },
  loaderContainer: {
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderText: {
    marginTop: 12,
    color: '#64748B',
    fontWeight: '600',
  },
});
