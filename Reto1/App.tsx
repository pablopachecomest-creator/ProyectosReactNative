import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Bienvenido al mejor colegio de Cuenca</Text>
      <Button title="Oferta Academica"
        onPress={() => Alert.alert('Oferta Academica', 'Aquí estarán tus Ofertas Academicas')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Aquí estarán tus horarios')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Aquí estará el contacto')} />
    </View>
  );
}
