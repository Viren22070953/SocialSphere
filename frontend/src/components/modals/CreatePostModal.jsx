import { ImagePlus, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { postApi } from "../../api/postApi";
import { useToast } from "../../hooks/useToast";
import { closeCreatePost } from "../../store/uiSlice";
import { getErrorMessage } from "../../utils/error";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

export default function CreatePostModal() {
  const open = useSelector((state) => state.ui.createPostOpen);
  const dispatch = useDispatch();
  const toast = useToast();
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!image) {
      setPreview("");
      return undefined;
    }
    const url = URL.createObjectURL(image);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  const close = () => {
    dispatch(closeCreatePost());
    setCaption("");
    setImage(null);
  };

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      if (image) data.append("image", image);
      data.append("caption", caption);
      const response = await postApi.create(data);
      window.dispatchEvent(new CustomEvent("socialsphere:post-created", { detail: response.data.post }));
      toast.success("Your post is live in the sphere.");
      close();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not publish your post."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={close} title="Create post" className="max-w-xl">
      <form className="space-y-5" onSubmit={submit}>
        <label className="group block overflow-hidden rounded-3xl border-2 border-dashed border-zinc-200 bg-zinc-50 text-center dark:border-white/10 dark:bg-white/[0.03]">
          {preview ? (
            <img src={preview} alt="Upload preview" className="aspect-square w-full object-cover" />
          ) : (
            <span className="flex aspect-[4/3] flex-col items-center justify-center gap-3 text-zinc-500">
              <span className="grid h-14 w-14 place-content-center rounded-2xl bg-violet-500/10 text-violet-500">
                <ImagePlus />
              </span>
              <span className="text-sm font-semibold">Drop your moment here</span>
              <span className="text-xs">JPG, PNG or WEBP</span>
            </span>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={(event) => setImage(event.target.files?.[0] || null)}
            className="hidden"
          />
        </label>
        <textarea
          value={caption}
          maxLength={500}
          onChange={(event) => setCaption(event.target.value)}
          placeholder="What is happening in your orbit?"
          className="h-24 w-full resize-none rounded-2xl border border-zinc-200 bg-transparent p-4 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:text-white"
        />
        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>{caption.length}/500</span>
          <Button loading={loading} type="submit" className="px-7">
            <Upload size={17} />
            Share
          </Button>
        </div>
      </form>
    </Modal>
  );
}
