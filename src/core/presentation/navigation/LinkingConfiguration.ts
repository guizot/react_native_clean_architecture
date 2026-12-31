import { LinkingOptions } from "@react-navigation/native";
import * as Linking from "expo-linking";
import { RootStackParamList } from "./types";

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [Linking.createURL("/")],
  config: {
    screens: {
      Main: "",
      GithubList: "github-list",
      GithubDetail: "github-detail/:username",
      GithubFavorite: "github-favorite",
      NotFound: "*",
    },
  },
};

export default linking;
