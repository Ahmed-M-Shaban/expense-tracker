import EmojiPicker from "emoji-picker-react";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { LuImage, LuX } from "react-icons/lu";

interface EmojiPickerPopupProps {
  icon: string | undefined;
  onSelect: (selectedIcon: string | undefined) => void;
}
const EmojiPickerPopup = ({
  icon,
  onSelect,
}: EmojiPickerPopupProps): React.ReactNode => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="flex flex-col md:flex-row items-start gap-5 mb-6">
      <div
        className="flex items-center gap-4 cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <div className="w-12 h-12 flex items-center justify-center text-2xl bg-purple-50 text-primary rounded-lg">
          {icon ? (
            <img src={icon} alt="Icon" className="w-12 h-12" />
          ) : (
            <LuImage />
          )}
        </div>
        <p className="dark:text-white">
          {icon ? t("change-icon") : t("pick-icon")}
        </p>
      </div>

      {isOpen && (
        <div className="relative">
          <button
            className="w-7 h-7 flex items-center justify-center bg-white border border-gray-200 rounded-full absolute -top-2 -right-2 z-10 cursor-pointer"
            onClick={() => setIsOpen(false)}
          >
            <LuX />
          </button>
          <EmojiPicker
            open={isOpen}
            onEmojiClick={(emoji) => onSelect(emoji?.imageUrl || undefined)}
          />
        </div>
      )}
    </div>
  );
};

export default EmojiPickerPopup;
