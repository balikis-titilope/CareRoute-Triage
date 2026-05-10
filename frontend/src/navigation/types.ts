import { NavigatorScreenParams } from '@react-navigation/native';

export type PublicStackParamList = {
  Home: undefined;
  Login: undefined;
  IntakeStart: undefined;
};

export type IntakeStackParamList = {
  IntakeWizard: { step?: number } | undefined;
  IntakeProcessing: undefined;
  IntakeResult: undefined;
};

export type AdminStackParamList = {
  Dashboard: undefined;
  IntakeDetail: { id: string };
};

export type RootStackParamList = {
  Public: NavigatorScreenParams<PublicStackParamList>;
  Intake: NavigatorScreenParams<IntakeStackParamList>;
  Admin: NavigatorScreenParams<AdminStackParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
