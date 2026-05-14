

import React from 'react';
import {
  StyleSheet, Text, View, ScrollView
} from 'react-native';

import { BlackLayout } from '@/layouts';
import {
  NotificationItem,
  NotificationSection,
} from "@/components/notifications";

import { NOTIFICATIONS_DATA } from "@/data";

const NotificationsScreen = () => {

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Notifications</Text>
    </View>
  );

  return (
    <BlackLayout>
      {renderHeader()}

      <View style={styles.content}>
        <ScrollView showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}>
          
          {NOTIFICATIONS_DATA.map((section) => (
            <NotificationSection
              key={section.title}
              title={section.title}
            >
              {section.data.map((item) => (
                <NotificationItem
                  key={item.id}
                  title={item.title}
                  message={item.message}
                  time={item.time}
                  icon={item.icon}
                  isNew={item.isNew}
                />
              ))}
            </NotificationSection>
          ))}

        </ScrollView>
      </View>
    </BlackLayout>
  );
};

export default NotificationsScreen;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
});