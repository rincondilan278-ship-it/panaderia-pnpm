export type HomeStackParamList = {
  Home: undefined;
  Detail: { productId: string };
  Create: undefined;
  Edit: { productId: string };
  Settings: undefined;
  Profile: undefined;
};

export type RootStackParamList = HomeStackParamList;

export type AuthStackParamList = {
  Login: undefined;
};

export type AppStackParamList = HomeStackParamList;
