import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

// Menghitung harga setelah diskon.
function finalPrice(price, discount) {
  if (!discount) return price;
  return price - (price * discount) / 100;
}

function formatRupiah(usd) {
  // DummyJSON memakai USD; kita tampilkan sebagai perkiraan Rupiah (kurs contoh 16.000).
  const rp = Math.round(usd * 16000);
  return 'Rp' + rp.toLocaleString('id-ID');
}

/**
 * Kartu produk yang dipakai di Katalog & Wishlist.
 * Props:
 *  - product           : objek produk
 *  - width             : lebar kartu (untuk grid responsif)
 *  - onPress           : buka detail
 *  - onToggleWishlist  : tambah/hapus wishlist
 *  - wishlisted        : status wishlist (boolean)
 */
export default function ProductCard({ product, width, onPress, onToggleWishlist, wishlisted }) {
  const hasDiscount = product.discountPercentage > 0;
  const price = finalPrice(product.price, product.discountPercentage);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, { width }, pressed && styles.pressed]}
    >
      <View style={styles.imageWrap}>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="cover"
        />

        {hasDiscount ? (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>
              -{Math.round(product.discountPercentage)}%
            </Text>
          </View>
        ) : null}

        {onToggleWishlist ? (
          <Pressable
            style={styles.heartBtn}
            onPress={onToggleWishlist}
            hitSlop={8}
          >
            <Ionicons
              name={wishlisted ? 'heart' : 'heart-outline'}
              size={18}
              color={wishlisted ? colors.danger : colors.textMuted}
            />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.body}>
        <Text style={styles.category} numberOfLines={1}>
          {product.category}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>

        <View style={styles.rowBetween}>
          <Text style={styles.price} numberOfLines={1}>
            {formatRupiah(price)}
          </Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={12} color={colors.star} />
            <Text style={styles.rating}>{Number(product.rating).toFixed(1)}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.9,
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.primaryLight,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.danger,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  discountText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '800',
  },
  heartBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: colors.white,
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    padding: 10,
  },
  category: {
    fontSize: 11,
    color: colors.accent,
    fontWeight: '700',
    textTransform: 'capitalize',
    marginBottom: 2,
  },
  title: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.text,
    minHeight: 36,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  price: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.primary,
    flexShrink: 1,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 6,
  },
  rating: {
    fontSize: 12,
    color: colors.textMuted,
    marginLeft: 2,
    fontWeight: '600',
  },
});
