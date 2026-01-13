import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Drawer } from "expo-router/drawer";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";


type DrawerItemProps = {
  icon: keyof typeof MaterialIcons.glyphMap;
  label: string;
  count?: string;
  badge?: string;
  badgeColor?: string;
  active?: boolean;
};


const DrawerItem = ({
  icon,
  label,
  count,
  badge,
  badgeColor,
  active = false,
}: DrawerItemProps) => {
  return (
    <TouchableOpacity style={[styles.item, active && styles.active]}>
      <MaterialIcons
        name={icon}
        size={22}
        color={active ? "#d93025" : "#555"}
      />
      <Text style={[styles.label, active && styles.activeLabel]}>
        {label}
      </Text>
      {count && <Text style={styles.count}>{count}</Text>}
      {badge && badgeColor && (
        <View style={[styles.badge, { backgroundColor: badgeColor }]}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const Divider = () => <View style={styles.divider} />;

function GmailDrawer() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.gmail}>Gmail</Text>
        </View>

        <DrawerItem icon="all-inbox" label="Все ящики" count="99+" />
        <DrawerItem icon="inbox" label="Несортированные" count="99+" active />
        <DrawerItem
          icon="people"
          label="Соцсети"
          badge="Новых: 3"
          badgeColor="#1a73e8"
        />
        <DrawerItem
          icon="local-offer"
          label="Промоакции"
          badge="Новых: 99+"
          badgeColor="#1e8e3e"
        />
        <DrawerItem
          icon="info"
          label="Оповещения"
          badge="Новых: 99+"
          badgeColor="#f29900"
        />

        <Divider />

        <DrawerItem icon="star-outline" label="Помеченные" />
        <DrawerItem icon="schedule" label="Отложенные" />
        <DrawerItem icon="label-important-outline" label="Важные" count="28" />
        <DrawerItem icon="shopping-bag" label="Покупки" count="4" />
        <DrawerItem icon="send" label="Отправленные" />
        <DrawerItem icon="schedule-send" label="Запланированные" />
        <DrawerItem icon="outbox" label="Исходящие" />
        <DrawerItem icon="drafts" label="Черновики" count="1" />
        <DrawerItem icon="mail-outline" label="Вся почта" />
        <DrawerItem icon="report-gmailerrorred" label="Спам" />
        <DrawerItem icon="delete-outline" label="Корзина" />

        <Divider />

        <DrawerItem icon="add" label="Создать" />
        <DrawerItem icon="settings" label="Настройки" />
        <DrawerItem icon="feedback" label="Отправить отзыв" />
        <DrawerItem icon="help-outline" label="Справка" />
      </ScrollView>
    </SafeAreaView>
  );
}

export default function RootLayout() {
  return (
    <>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Drawer
          screenOptions={{
            headerShown: true,        
            drawerType: "front",     
            drawerStyle: { width: 300 },
          }}
          drawerContent={() => <GmailDrawer />}
        >
          <Drawer.Screen
            name="(tabs)"
            options={{
              title: "Gmail",
            }}
          />
        </Drawer>
      </GestureHandlerRootView>

      <StatusBar style="auto" />
    </>
  );
}


const styles = StyleSheet.create({
  header: {
    padding: 16,
  },
  gmail: {
    fontSize: 22,
    fontWeight: "600",
    color: "#696969",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 16,
  },
  active: {
    backgroundColor: "#fdecea",
    borderTopRightRadius: 30,
    borderBottomRightRadius: 30,
  },
  label: {
    flex: 1,
    fontSize: 15,
    color: "#333",
  },
  activeLabel: {
    color: "#d93025",
    fontWeight: "600",
  },
  count: {
    fontSize: 13,
    color: "#666",
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 8,
  },
});
