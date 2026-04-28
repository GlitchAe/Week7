import Animated, { FadeInUp } from 'react-native-reanimated';

// Gunakan ini di dalam fungsi renderItem milik FlatList atau Map
const renderUser = ({ item, index }) => (
  <Animated.View 
    // Bagian 'index * 100' memastikan setiap user punya waktu animasi berbeda
    entering={FadeInUp.delay(index * 100).duration(500)} 
    style={styles.card}
  >
    <Text>{item.name}</Text>
  </Animated.View>
);