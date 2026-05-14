import React, { useState } from "react";
import {
  View, FlatList, Dimensions, StyleSheet
} from "react-native";
import { InterestPill, TitleBlock, 
  AppButton, InlineActionText } from "@/components"
import { BlackLayout } from "@/layouts";
import { INTERESTS } from "@/data";
import { useInterests } from "@/context";
import { useAppNavigation } from "@/hooks";
import { CONSTANTS } from "@/constants";

const { width } = Dimensions.get("window");
const numColumns = width > 768 ? 3 : 2;

const {
  CHOOSE_INTEREST, CHOOSE_INTEREST_DESC, I_WILL_DO_IT_LATER, SKIP,
  CONTINUE
} = CONSTANTS.CHOOSE_INTEREST_SCREEN

const ChooseInterestScreen = () => {
  const { goToMovieTab } = useAppNavigation();
  const { setInterests } = useInterests();
  const [selected, setSelected] = useState<string[]>([]);

  const toggleInterest = (item: string) => {
    setSelected(prev =>
      prev.includes(item)
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };

  const handleContinue = () => {
    if (selected.length > 0) {
      setInterests(selected);
      goToMovieTab()
    }
  };

  return (
    <BlackLayout>
      <View style={styles.container}>
        <TitleBlock
          title={CHOOSE_INTEREST}
          subtitle={CHOOSE_INTEREST_DESC}
        />

        <FlatList
          data={INTERESTS}
          key={numColumns}
          numColumns={numColumns}
          columnWrapperStyle={styles.row}
          keyExtractor={(item) => item}
          style={{ paddingTop: 20 }}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <InterestPill
                label={item}
                selected={selected.includes(item)}
                onPress={() => toggleInterest(item)}
              />
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
        <AppButton disabled={selected.length === 0} title={CONTINUE}
          onPress={handleContinue} style={{ width: 220, height: 50, alignSelf: 'center' }} />

        <InlineActionText text={I_WILL_DO_IT_LATER} actionText={SKIP}
          onPress={goToMovieTab} textStyle={{ alignSelf: 'center', marginBottom: 20 }} />

      </View>
    </BlackLayout>
  );
};

export default ChooseInterestScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
    gap: 20,
  },
  skipBtn: {
    position: 'absolute',
    right: 0,
    width: 70,
    height: 35,
    backgroundColor: '#c8cec8'
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  item: {
    flex: 1,
    marginHorizontal: 4,
  },
});
