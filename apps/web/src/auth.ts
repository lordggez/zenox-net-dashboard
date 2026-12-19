
import NextAuth from "next-auth";
import Discord from "next-auth/providers/discord";

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,

  session: {
    strategy: "jwt",
  },

  providers: [
    Discord({
      issuer: "https://discord.com",
      authorization: {
        params: {
          scope: "identify guilds",
        },
      },
    }),
  ],

  callbacks: {
    async jwt({ token, account }) {
      if (account?.provider === "discord" && account.access_token) {
        const extendedToken = token as typeof token & {
          discordAccessToken?: string;
        };

        extendedToken.discordAccessToken = account.access_token;
      }

      return token;
    },
  },
});
