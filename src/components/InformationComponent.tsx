import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

const infoItems = ['Share this app', 'Rate this app', 'Write to us'];

export const InformationComponent = () => {
  return (
    <View style={styles.informationContainer}>
      <View style={styles.informationBlock}>
        {infoItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.informationElement,
              index !== 0 && styles.elementBorder,
            ]}
          >
            <Text style={styles.text}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.versionBlock}>
        <Text style={styles.text}>Version (0)</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  informationContainer:{
    flex: 1,
    marginTop: 20,
    gap: 12,
  },
  informationBlock: {
    width: '100%',
    borderRadius: 12,
    paddingVertical: 8,
    overflow: 'hidden',
    backgroundColor: '#444444',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  informationElement: {
    height: 50,
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  elementBorder: {
    borderTopWidth: 1,
    borderColor: '#666',
  },
  versionBlock:{
    alignSelf: 'center',
  },
  text: {
    fontSize: 16,
    color: '#fff',
  },
});
