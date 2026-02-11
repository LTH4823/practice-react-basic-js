//NextJS 사용 방식 -> Client Component 선언
'use client';

import SampleComponent from "@/components/ex1/sampleComponent";
import ArrComponent from "@/components/ex1/arrComponent";


//화면 노출을 위한 함수 선언
export default function Ex1Page() {

  //변수 선언
  const message = "Hello World" 

  //JSX 문법 형식 반환 값
  //tailwind css className에 사용
  return (
    <>
      <div className="text-3xl bg-blue-300 border m-2 p-2 text-white" >{message}</div>
      <SampleComponent></SampleComponent>
      <ArrComponent></ArrComponent>
    </>
  );
}