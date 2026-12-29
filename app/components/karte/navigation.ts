import { createNavigation } from "next-intl/navigation";
import { routing } from "@/i18n/routing";

/** 言語プレフィックスの付与と、言語切り替え時のCookie更新を next-intl に任せるための Link */
export const { Link } = createNavigation(routing);
