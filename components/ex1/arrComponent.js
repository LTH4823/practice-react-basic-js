//NextJS 사용 방식 -> Client Component 선언
'use client'

export default function ArrComponent(){

    //배열 arr 선언
    const arr = [1, 2, 3, 4, 5, 6]
    
    //map 선언 배열 반환 변수 선언
    //key 선언은 react 특성상 어떤 요소가 바뀌는지 정확한 필요가 있어 선언
    //key 속성 값은 고유한 값으로 지정하거나 인덱스 번호 사용
    const resultArr = arr.map((ele, idx) => 
        
        // 단순 반환 식
        // <div key={ele}>{ele}</div>

        // 변수 서언 시 조건문 추가 반환 식
        // {const odd = ele % 2

        //     return (
        //         <div key={ele}>
        //             {ele}...{odd === 0 ? '짝수' : '홀수'}
        //         </div>
        //     )
        // }

        //
        {const odd = ele % 2

            return (
                <div key={idx}>
                    {ele}...{odd === 0 ? '짝수' : '홀수'}
                </div>
            )
        }
    )

    //추가 배열 함수
    function makeArr(){

        const arr = []

        for(let i= 1; i< 10; i ++){
            arr.push(<li key={i}>{i}</li>)
        }
        
        return arr;
    }

    //map 반환 변수 resultArr 출력
    //추가 배열 arr makeArr 함수로 출력
    return (
        <>
            { resultArr }
            <ul>
                {makeArr()}
            </ul>
        </>
    )

}