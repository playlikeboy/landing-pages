"use client";

import {
  OpenPanelComponent,
  type TrackProperties,
  useOpenPanel,
} from "@openpanel/nextjs";

const isProd = process.env.NODE_ENV === "production";

const Provider = () => {
  const clientId = process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID;
  if (!clientId) return null;

  return (
    <OpenPanelComponent
      clientId={clientId}
      trackAttributes={true}
      trackScreenViews={isProd}
      trackOutgoingLinks={isProd}
    />
  );
};

const track = (options: { event: string } & TrackProperties) => {
  const { track: openTrack } = useOpenPanel();

  if (!isProd || !process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID) {
    return;
  }

  const { event, ...rest } = options;

  openTrack(event, rest);
};

export { Provider, track };
