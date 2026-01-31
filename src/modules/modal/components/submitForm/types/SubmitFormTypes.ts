export type TUserState = {
  name: string;
  organization: string;
  phone: string;
  email: string;
};
export type TFormErrors = {
  name?: string;
  organization?: string;
  phone?: string;
  email?: string;
  form?: string;
};