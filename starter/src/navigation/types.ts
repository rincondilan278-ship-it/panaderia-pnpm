export type HomeStackParamList = {
  Home: undefined;
  Detail: { productId: string };
  Create: undefined;
  Edit: { productId: string };
};

export type RootStackParamList = HomeStackParamList;