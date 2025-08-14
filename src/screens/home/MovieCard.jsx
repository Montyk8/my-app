import { memo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";
import { Modal } from "../../components/ui/Modal";
import { ModalSerials } from "../../components/ui/ModalSerials";

function MovieCard({ image, rating, trailerYoutubeId, seria }) {
  const [isOpenTrailer, setIsOpenTrailer] = useState(false);
  const [isOpenSeries, setIsOpenSeries] = useState(false);

  const openTrailer = useCallback(() => {
    setIsOpenTrailer(true);
  }, []);

  return (
    <div className="relative w-[200px] rounded-2xl overflow-hidden bg-neutral-900 shadow-lg">
      {isOpenTrailer && (
        <Modal
          onClose={() => {
            setIsOpenTrailer(false);
          }}
        >
          <iframe
            width="373"
            height="210"
            src={`https://www.youtube.com/embed/${trailerYoutubeId}?amp;controls=0`}
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          />
        </Modal>
      )}

      {isOpenSeries && (
        <ModalSerials
          onClose={() => {
            setIsOpenSeries(false);
          }}
        >
          <iframe
            width="800"
            height="300"
            src={seria}
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          />
          {/* <video width="1200" height="1240" controls>
            <source src={seria} type="video/mp4" />
            Your browser does not support the video tag.
          </video> */}
        </ModalSerials>
      )}

      <img
        className="w-full h-auto object-cover"
        onClick={() => {
          setIsOpenSeries(true);
        }}
        src={image}
        alt=""
        width={200}
      />
      <div className="bg-green-500 w-[30px] absolute bottom-[260px] left-[5px] text-center">
        {rating}
      </div>
      <div className="absolute top-4 left-[100px] z-60 w-full z-50 flex items-center">
        <FavoriteButton />
        <button
          className="bg-red relative fixed right-[5px] rounded-2xl overflow-hidden  w-[50px] hover:scale-103 transition-transform duration-200"
          onClick={openTrailer}
        >
          👌
        </button>
        <Link
          to={`/movie/${trailerYoutubeId}`}
          className="bg-red relative fixed right-[5px] rounded-2xl overflow-hidden  w-[50px]  transition-transform duration-200"
        >
          🔗
        </Link>
        {/* <button classname="absolute top-[1px] right-[6px] w-[5px] h-[px] bg-black">f</button> */}
      </div>
    </div>
  );
}

export default memo(MovieCard);
