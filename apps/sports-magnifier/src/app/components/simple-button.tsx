interface SimpleButtonProps {
  buttonTitle: string;
  onClick?: () => void; // Optional click handler
}


export default function SimpleButton({ buttonTitle, onClick }: SimpleButtonProps) {
  return (
    <button onClick={() => console.log(buttonTitle)}>
      {buttonTitle}
    </button>
  )
}
