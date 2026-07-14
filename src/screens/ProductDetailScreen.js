import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { fetchProductById } from '../api/api';
import { useWishlist } from '../context/WishlistContext';
import StateView from '../components/StateView';
import AppButton from '../components/AppButton';

function formatRupiah(usd) {
  const rp = Math.round(usd * 16000);
  return 'Rp' + rp.toLocaleString('id-ID');
}

export default function ProductDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const { width } = useWindowDimensions();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProductById(id);
      setProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Header navigation={navigation} title="Detail Produk" />
        <StateView type="loading" message="Memuat detail produk..." />
      </SafeAreaView>
    );
  }

  if (error || !product) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Header navigation={navigation} title="Detail Produk" />
        <StateView type="error" message={error || 'Produk tidak ditemukan.'} onRetry={load} />
      </SafeAreaView>
    );
  }

  const images = product.images && product.images.length ? product.images : [product.thumbnail];
  const wishlisted = isInWishlist(product.id);
  const hasDiscount = product.discountPercentage > 0;
  const finalPrice = hasDiscount
    ? product.price - (product.price * product.discountPercentage) / 100
    : product.price;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header
        navigation={navigation}
        title="Detail Produk"
        right={
          <Pressable onPress={() => toggleWishlist(product)} hitSlop={8}>
            <Ionicons
              name={wishlisted ? 'heart' : 'heart-outline'}
              size={24}
              color={wishlisted ? colors.danger : colors.text}
            />
          </Pressable>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Galeri gambar */}
        <View>
          <FlatList
            data={images}
            keyExtractor={(uri, i) => `${uri}-${i}`}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveImage(idx);
            }}
            renderItem={({ item }) => (
              <Image
                source={{ uri: item }}
                style={{ width, height: width * 0.9, backgroundColor: colors.primaryLight }}
                resizeMode="contain"
              />
            )}
          />
          {images.length > 1 ? (
            <View style={styles.dots}>
              {images.map((_, i) => (
                <View
                  key={i}
                  style={[styles.dot, i === activeImage && styles.dotActive]}
                />
              ))}
            </View>
          ) : null}
        </View>

        <View style={styles.info}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.metaRow}>
            <View style={styles.ratingBox}>
              <Ionicons name="star" size={14} color={colors.star} />
              <Text style={styles.ratingText}>
                {Number(product.rating).toFixed(1)}
              </Text>
            </View>
            <Text style={styles.stock}>
              {product.stock > 0 ? `Stok: ${product.stock}` : 'Stok habis'}
            </Text>
            {product.brand ? <Text style={styles.brand}>• {product.brand}</Text> : null}
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatRupiah(finalPrice)}</Text>
            {hasDiscount ? (
              <>
                <Text style={styles.oldPrice}>{formatRupiah(product.price)}</Text>
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>
                    -{Math.round(product.discountPercentage)}%
                  </Text>
                </View>
              </>
            ) : null}
          </View>

          <Text style={styles.sectionTitle}>Deskripsi</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      {/* Tombol aksi bawah */}
      <View style={styles.bottomBar}>
        <AppButton
          title={wishlisted ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist'}
          variant={wishlisted ? 'outline' : 'primary'}
          icon={wishlisted ? 'heart-dislike-outline' : 'heart-outline'}
          onPress={() => {
            toggleWishlist(product);
          }}
          style={styles.flexBtn}
        />
        <Pressable
          style={styles.cartBtn}
          onPress={() => Alert.alert('KampusMarket', 'Fitur checkout adalah simulasi 🙂')}
        >
          <Ionicons name="cart-outline" size={24} color={colors.white} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

// Header sederhana dengan tombol kembali.
function Header({ navigation, title, right }) {
  return (
    <View style={styles.header}>
      <Pressable onPress={() => navigation.goBack()} hitSlop={8}>
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </Pressable>
      <Text style={styles.headerTitle} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.headerRight}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  scroll: { paddingBottom: 24 },
  header: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.surface,
  },
  headerTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    marginLeft: 12,
  },
  headerRight: { width: 28, alignItems: 'flex-end' },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.border,
    marginHorizontal: 3,
  },
  dotActive: { backgroundColor: colors.primary, width: 18 },
  info: { padding: 16 },
  category: {
    fontSize: 13,
    color: colors.accent,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  title: { fontSize: 21, fontWeight: '800', color: colors.text, marginTop: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, flexWrap: 'wrap' },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 10,
  },
  ratingText: { marginLeft: 4, fontWeight: '700', color: colors.text, fontSize: 13 },
  stock: { color: colors.textMuted, fontSize: 13, marginRight: 8 },
  brand: { color: colors.textMuted, fontSize: 13, textTransform: 'capitalize' },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16, flexWrap: 'wrap' },
  price: { fontSize: 26, fontWeight: '900', color: colors.primary },
  oldPrice: {
    fontSize: 15,
    color: colors.textLight,
    textDecorationLine: 'line-through',
    marginLeft: 10,
  },
  discountBadge: {
    backgroundColor: colors.danger,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginLeft: 10,
  },
  discountText: { color: colors.white, fontWeight: '800', fontSize: 12 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: 22,
    marginBottom: 6,
  },
  description: { fontSize: 14.5, color: colors.textMuted, lineHeight: 22 },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  flexBtn: { flex: 1 },
  cartBtn: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
});
