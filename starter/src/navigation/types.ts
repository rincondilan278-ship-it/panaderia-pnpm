
export type HomeStackParamList = {
  Home: undefined;
  Detail: { productId: string };
  Create: undefined;
  Edit: { productId: string };
  Settings: undefined;
};

export type RootStackParamList = HomeStackParamList;
