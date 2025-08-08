import { useState } from 'react';
import {
  Switch,
  Text,
  View,
  Button,
  Modal,
  Pressable,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import DateTimePicker, {DateTimePickerEvent} from '@react-native-community/datetimepicker';

export const NotificationComponent = () => {
  const [isEnabled, setIsEnabled] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [date, setDate] = useState<Date>(new Date());

  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  const handleConfirm = () => {
    setOpen(false);
  };
  const handleCancel = () => {
    setOpen(false);
    setIsEnabled(false);
  };
  const handleChange = (_: DateTimePickerEvent, selectedDate?: Date | undefined) => {
    if (selectedDate) {
      setDate(selectedDate);
    }
  }
  return (
    <View style={styles.mainContainer}>
      <View style={styles.checkboxSection}>
        <Text style={styles.text}>Notification</Text>
        <Switch
          style={styles.checkbox}
          trackColor={{ false: '#767577', true: '#2a9df4' }}
          thumbColor={'#f4f3f4'}
          ios_backgroundColor={'#f1f1f1'}
          onValueChange={toggleSwitch}
          value={isEnabled}
        />
      </View>
      {isEnabled && (
        <View style={styles.timeSection}>
          <TouchableOpacity
            onPress={() => setOpen(true)}
            style={styles.modalBtn}
          >
            <Text style={[styles.text,{fontWeight:'bold'}]}>Choose time</Text>
          </TouchableOpacity>

          <Modal
            visible={open}
            transparent
            animationType="slide"
            style={styles.modal}
          >
            <Pressable onPress={handleCancel} style={styles.closeView}>
              <View style={styles.modalMainSection}>
                <View style={styles.modalBlock}>
                  <View style={styles.dateSection}>
                    <DateTimePicker
                      value={date}
                      mode="time"
                      display="spinner"
                      onChange={handleChange}
                      is24Hour
                      style={styles.datePicker}
                    />
                  </View>
                  <View style={styles.btnSection}>
                    <Button title="Cancel" onPress={handleCancel} />
                    <Button title="Confirm" onPress={handleConfirm} />
                  </View>
                </View>
              </View>
            </Pressable>
          </Modal>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingVertical: 20,
  },
  checkboxSection: {
    width: '100%',
    marginBottom: 8,

    position: 'relative',
  },
  checkbox: {
    position: 'absolute',
    top: -6,
    right: 10,
  },
  timeSection: {
    alignItems: 'center',
  },
  text: {
    color: '#ffffff',
  },
  modal: {
    flex: 1,
  },
  modalMainSection: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalBlock: {
    width: '100%',
    backgroundColor: 'white',
    padding: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalBtn: {
    height: 40,
    width: 200,
    backgroundColor: '#666',
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 6.27,
    elevation: 10,
    marginTop: 8,

    justifyContent: 'center',
    alignItems: 'center',
  },
  closeView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: '#00000088',
  },
  dateSection: {
    width: '100%',
    alignItems: 'center',
  },
  datePicker: {
    backgroundColor: 'white',
  },
  btnSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
});
