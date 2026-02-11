//NextJS 사용 방식 -> Client Component 선언
'use client'

export default function SampleComponent(){
    
    const num = 10;

    //숫자 분류 함수
    function checkNum(value){

        const odd = value % 3

        if(odd === 0 ){
            return '3의 배수'
        }else if(odd === 1 ){
            return <>나머지가 1</>
        }else {
            return <div><h2>나머지가 2</h2></div>
        }

    }

    //if else 삼항 연산자 변수 num으로 출력
    //{} 영역내 checkNum 함수하여 분류 출력
    return (
        <>
            <div> { num % 1 === 0 ? 'EVEN' : 'ODD' } </div>
            <div>{checkNum(num)}</div>
        </>
    )

}