import React from 'react';
import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import StateView from '../components/StateView';

const H_PADDING = 16;
const GRID_GAP = 12;

export default function WishlistScreen({ navigation }) {
  const { items, isInWishlist, toggleWishlist } = useWishlist();
  const { width } = useWindowDimensions();
  const cardWidth = (width - H_PADDING * 2 - GRID_GAP) / 2;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Wishlist</Text>
        <Text style={styles.subtitle}>
          {items.length} produk disimpan
        </Text>
      </View>

      {items.length === 0 ? (
        <StateView
          type="empty"
          message="Belum ada produk di wishlist. Tekan ikon hati pada produk untuk menyimpannya."
        />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.column}
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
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
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: H_PADDING, paddingTop: 10, paddingBottom: 4 },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 13.5, color: colors.textMuted, marginTop: 2 },
  grid: { paddingHorizontal: H_PADDING, paddingTop: 12, paddingBottom: 24 },
  column: { justifyContent: 'space-between', marginBottom: GRID_GAP },
});
