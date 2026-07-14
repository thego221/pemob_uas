import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import useDebounce from '../hooks/useDebounce';
import {
  fetchCategories,
  fetchProducts,
  fetchProductsByCategory,
  searchProducts,
} from '../api/api';
import SearchBar from '../components/SearchBar';
import CategoryChip from '../components/CategoryChip';
import ProductCard from '../components/ProductCard';
import StateView from '../components/StateView';

const H_PADDING = 16;
const GRID_GAP = 12;

export default function CatalogScreen({ navigation }) {
  const { user } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { width } = useWindowDimensions();

  // Lebar kartu untuk grid 2 kolom yang menyesuaikan ukuran layar.
  const cardWidth = (width - H_PADDING * 2 - GRID_GAP) / 2;

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 450);

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Ref untuk mengabaikan respons lama (race condition) saat request cepat berganti.
  const requestId = useRef(0);

  // Muat daftar kategori sekali di awal.
  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => setCategories([])); // kategori gagal tidak menghentikan katalog
  }, []);

  // Fungsi memuat produk sesuai kondisi (search / kategori / semua).
  const loadProducts = useCallback(
    async (isRefresh = false) => {
      const currentId = ++requestId.current;
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);

      try {
        let data;
        if (debouncedQuery.trim()) {
          data = await searchProducts(debouncedQuery.trim());
        } else if (selectedCategory) {
          data = await fetchProductsByCategory(selectedCategory);
        } else {
          data = await fetchProducts({ limit: 30 });
        }
        // Abaikan jika sudah ada request lebih baru.
        if (currentId !== requestId.current) return;
        setProducts(data.products || []);
      } catch (err) {
        if (currentId !== requestId.current) return;
        setError(err.message);
        setProducts([]);
      } finally {
        if (currentId === requestId.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [debouncedQuery, selectedCategory]
  );

  // Muat ulang saat kata kunci (setelah debounce) atau kategori berubah.
  useEffect(() => {
    loadProducts(false);
  }, [loadProducts]);

  function onSelectCategory(slug) {
    setQuery(''); // reset pencarian saat memilih kategori
    setSelectedCategory((prev) => (prev === slug ? null : slug));
  }

  const renderHeader = (
    <View>
      <Text style={styles.greeting}>Halo, {user?.name?.split(' ')[0] || 'Mahasiswa'} 👋</Text>
      <Text style={styles.subtitle}>Temukan barang bekas terbaik hari ini</Text>

      <View style={styles.searchWrap}>
        <SearchBar value={query} onChangeText={setQuery} />
      </View>

      <FlatList
        data={[{ slug: null, name: 'Semua' }, ...categories]}
        keyExtractor={(item) => item.slug || 'all'}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catList}
        renderItem={({ item }) => (
          <CategoryChip
            label={item.name}
            active={selectedCategory === item.slug}
            onPress={() => onSelectCategory(item.slug)}
          />
        )}
      />

      {!loading && !error ? (
        <Text style={styles.resultCount}>
          {products.length} produk ditemukan
        </Text>
      ) : null}
    </View>
  );

  // Konten utama (list / loading / error / kosong)
  let body;
  if (loading) {
    body = <StateView type="loading" message="Memuat produk..." />;
  } else if (error) {
    body = <StateView type="error" message={error} onRetry={() => loadProducts(false)} />;
  } else if (products.length === 0) {
    body = (
      <StateView
        type="empty"
        message="Coba kata kunci atau kategori lain."
      />
    );
  } else {
    body = (
      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadProducts(true)}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            width={cardWidth}
            wishlisted={isInWishlist(item.id)}
            onToggleWishlist={() => toggleWishlist(item)}
            onPress={() =>
              navigation.navigate('ProductDetail', { id: item.id, title: item.title })
            }
          />
        )}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.headerBlock}>{renderHeader}</View>
      <View style={styles.flex}>{body}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  headerBlock: { paddingHorizontal: H_PADDING, paddingTop: 8 },
  greeting: { fontSize: 20, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 13.5, color: colors.textMuted, marginTop: 2 },
  searchWrap: { marginTop: 14 },
  catList: { paddingVertical: 14 },
  resultCount: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 4,
    fontWeight: '600',
  },
  grid: { paddingHorizontal: H_PADDING, paddingTop: 10, paddingBottom: 24 },
  column: { justifyContent: 'space-between', marginBottom: GRID_GAP },
});
