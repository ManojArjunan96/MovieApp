import React from "react";
import {
  View, StyleSheet,
  FlatList, ScrollView, useWindowDimensions
} from "react-native";
import { useInterests } from "@/context/InterestContext";
import { InterestPill, EmptyState, Header, Divider } from "@/components";
import { BlackLayout } from "@/layouts";
import { INTERESTS } from '@/data';
import { CONSTANTS, ICON_KEYS } from "@/constants";

const MyInterestScreen = () => {
  const { interests, toggleInterest } = useInterests();
  const { width, height } = useWindowDimensions();
  const numColumns = interests.length === 1 ? 1 : width > 768 ? 3 : 2;
  const MAX_TOP_HEIGHT = height * 0.5;

  const remaining = INTERESTS.filter(
    (item) => !interests.includes(item)
  );

  const {
    MY_INTERESTS, NO_INTERESTS_YET, START_EXPLORING_BELOW
  } = CONSTANTS.PROFILE_SCREEN

  const renderSelected = ({ item, index }: { item: string; index: number }) => {
    const isOdd = interests.length % numColumns !== 0;
    const isLast = index === interests.length - 1;
    const isOddLastItem = isOdd && isLast;

    return (
      <View style={[styles.item, isOddLastItem && styles.singleItem]}>
        <InterestPill
          label={item}
          selected
          onPress={() => toggleInterest(item)}
        />
      </View>
    );
  };

  return (
    <BlackLayout>
      <View style={styles.container}>
        <Header title={MY_INTERESTS} />

        <View style={[styles.topSection, { maxHeight: MAX_TOP_HEIGHT }]}>
          {/* {interests.length === 0 ? (
            <EmptyState
              title={NO_INTERESTS_YET}
              subtitle={START_EXPLORING_BELOW}
              icon={ICON_KEYS.EMPTY_STATE_MY_INTERESTS}
              isAnimate={true}
            />
          ) : ( */}
          <FlatList
            data={interests}
            key={numColumns}
            numColumns={numColumns}
            renderItem={renderSelected}
            keyExtractor={(item) => item}
            columnWrapperStyle={
              numColumns > 1
                ? {
                  justifyContent:
                    interests.length % numColumns !== 0
                      ? "flex-start"
                      : "space-between",
                  marginBottom: 12,
                }
                : undefined
            }
            contentContainerStyle={styles.selectedList}
            showsVerticalScrollIndicator={false}
          />
          {/* )} */}
        </View>

        {interests.length === 0 ? (
          <>
            <EmptyState size={60} title={NO_INTERESTS_YET}
              subtitle={START_EXPLORING_BELOW} icon={ICON_KEYS.EMPTY_STATE_MY_INTERESTS}
              isAnimate={true}
            />
            <Divider width="150%" thickness={1} color="#555" />
          </>
        ) : (
          <Divider width="150%" thickness={1} color="#555" />
        )}

        <View style={styles.bottomSection}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {remaining.map((item) => (
              <InterestPill
                key={item}
                label={item}
                selected={false}
                onPress={() => toggleInterest(item)}
              />
            ))}
          </ScrollView>
        </View>
      </View>
    </BlackLayout>
  );
};

export default MyInterestScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  topSection: {
    width: "100%",
  },
  selectedList: {
    paddingTop: 10,
    paddingBottom: 10,
  },
  item: {
    flex: 1,
    marginHorizontal: 4,
  },
  singleItem: {
    flex: 0,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  bottomSection: {
    flex: 1,
    marginTop: 10,
  },
  scrollContent: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
    paddingBottom: 20,
  },
});