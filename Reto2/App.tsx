import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi Agenda</Text>
      <Text>Pablo Pacheco</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Clases', 'Aqui estaran tus horarios de clases')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Aqui estaran actividades que debes hacer')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Aqui estaran cosas que debes hacer')} />
    </View>
  );
}
