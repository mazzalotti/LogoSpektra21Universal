
export interface ITags {
  id: number;
  name: string;
}

// TeamMemberCardsComponent
export interface ITeamMemberItem {
  id: number;
  name: string;
  job_title: string;
  slug: string;
  photo: string;
  meta_description: string;
  publish_date: Date;
  skill_tags: Array<ITags>;
  loadedPhoto?: boolean;
}

// TeamMemberDetailsComponent, TeamMemberSoloCardComponent
export interface ITeamMemberDetails {
  id: number;
  name: string;
  job_title: string;
  slug: string;
  body: string;
  photo: string;
  meta_description: string;
  meta_keywords: string;
  publish_date: Date;
  skill_tags: Array<ITags>;
  loadedPhoto?: boolean;
}

// BlogComponent
export interface IPostItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  photo: string;
  meta_description: string;
  publish_date: Date;
  tags: Array<ITags>;
}

// BlogPostDetailComponent
export interface IPostDetails {
  id: number;
  title: string;
  slug: string;
  body: string;
  meta_description: string;
  meta_keywords: string;
  publish_date: string;
  cover: string;
  tags: Array<ITags>;
}

// GalerijaComponent
export interface IGaleryItem {
  id: number;
  title: string;
  photo: string;
  photo_thumbnail: string;
}

// HomeMethodsComponent
export interface IMethodBoxItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  photo: string;
  color: string;
  icon: string;
}

// PoremecajiGovoraIJezikaComponent, RazvojnaMapaComponent, TretmaniComponent, CardItemListComponent
export interface ICardItem {
  id: number;
  title: string;
  slug: string;
  photo: string;
}

// DetailsPageComponent
export interface ICardDetails {
  id: number;
  title: string;
  main_title: string | null | undefined;
  slug: string;
  body: string;
  cover: string;
  meta_description: string;
  meta_keywords: string;
}

// MenuOnHoverComponent
export interface IMenuOnHoverItem {
  label: string;
  link: Array<string> | string;
}

// FooterComponent
export interface IBlogItemsForFooter {
  id: number;
  title: string;
  slug: string;
  publish_date: string;
  photo: string;
}

// FooterListOfFriends
export interface IListOfFriends {
  id: number;
  title: string;
  link: string;
  photo: string;
}
